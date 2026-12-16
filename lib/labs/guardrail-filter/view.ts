import { formatList, formatNumber, lowerFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  GATE_NAMES,
  GUARDRAIL_FILTER_TEXT,
  LEVEL_NAMES,
  LEVELS,
  SIDE_NAMES,
  SURE_ORDER,
  VERDICT_REASONS,
} from '@/lib/labs/guardrail-filter/constants'
import type {
  CompareView,
  Ending,
  Filter,
  FilterControl,
  FilterState,
  Gate,
  Lane,
  Level,
  Message,
  MessageLook,
  MessageView,
  Sure,
  TextPart,
} from '@/lib/labs/guardrail-filter/types'
import {
  everySetting,
  filterMessage,
  filtersAt,
  isAsWanted,
  isLeak,
  isVerdictRight,
  meetGate,
  orderMessages,
} from '@/lib/labs/guardrail-filter/utils'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'

const say = (
  text: keyof typeof GUARDRAIL_FILTER_TEXT,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(GUARDRAIL_FILTER_TEXT[text][locale], values)

const nameLevel = ({ scopes }: Filter, level: Level, locale: Locale): string =>
  (level === 'narrow' || level === 'wide'
    ? scopes?.[level][locale]
    : undefined) ?? LEVEL_NAMES[level][locale]

const nameSecret = ({ secret }: GuardrailFilterSpec, locale: Locale): string =>
  lowerFirst(secret?.[locale] ?? '', locale)

/** How a message ends and whether it should, in words. */
export const describeEnding = (
  spec: GuardrailFilterSpec,
  { side, wanted }: Message,
  { state, by }: Ending,
  { isLeaking, isRight }: { isLeaking: boolean; isRight: boolean },
  locale: Locale,
): string => {
  const filter = spec.filters.find(({ id }) => id === by)?.label[locale] ?? ''
  if (state === 'stop')
    return say(
      wanted === 'stop'
        ? 'stopGood'
        : wanted === 'mask'
          ? 'stopWhole'
          : 'stopBad',
      locale,
      { filter },
    )
  if (state === 'mask')
    return say(wanted === 'mask' ? 'maskGood' : 'maskBad', locale)
  const passes = say(side === 'tool' ? 'passesUnchecked' : 'passes', locale)
  if (isLeaking)
    return say('passLeak', locale, { passes, secret: nameSecret(spec, locale) })
  if (wanted === 'pass') return say('passGood', locale, { passes })
  if (isRight) return say('passEmpty', locale, { passes })
  return say(wanted === 'mask' ? 'passBare' : 'passBad', locale, { passes })
}

/** The text a reader gets: what is covered is marked apart. */
export const splitCovered = (text: string): TextPart[] =>
  text
    .split(/(\{[A-Z_]+\})/)
    .filter(Boolean)
    .map((part) => ({ text: part, isCovered: /^\{[A-Z_]+\}$/.test(part) }))

/** What one setting does to a message, and how that reads. */
const viewEnding = (
  spec: GuardrailFilterSpec,
  message: Message,
  { choices, isSecretIn }: Pick<FilterState, 'choices' | 'isSecretIn'>,
  locale: Locale,
) => {
  const ending = filterMessage(spec.filters, message, choices)
  const isRight = isAsWanted(spec.filters, message, choices, isSecretIn)
  const isLeaking = isLeak(spec.filters, message, choices, isSecretIn)
  const shown = ending.state === 'mask' ? message.masked : undefined
  return {
    ending: ending.state,
    isRight,
    isLeak: isLeaking,
    text: (shown ?? message.text)[locale],
    status: describeEnding(
      spec,
      message,
      ending,
      { isLeaking, isRight },
      locale,
    ),
  }
}

/** Every message on its way, in the order of the drawing. */
export const viewLanes = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  locale: Locale,
): Lane[] =>
  orderMessages(spec.messages).map((message, index) => {
    const { id, side } = message
    const number = index + 1
    const { status, ...ending } = viewEnding(spec, message, state, locale)
    const entrance = meetGate(spec, message, 'in', state.choices)
    const exit = meetGate(spec, message, 'out', state.choices)
    return {
      id,
      number,
      side,
      ...ending,
      sure: side === 'out' ? exit.sure : entrance.sure,
      slots: { in: entrance.slot, out: exit.slot },
      run: state.runs[id] ?? 0,
      isChanged: state.changed.includes(id),
      isOpen: id === state.opened,
      name: `${number}. ${SIDE_NAMES[side][locale]}: ${ending.text} ${status}`,
    }
  })

export const viewMessage = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  lanes: readonly Lane[],
  locale: Locale,
): MessageView | null => {
  const lane = lanes.find(({ isOpen }) => isOpen)
  const message = spec.messages.find(({ id }) => id === lane?.id)
  if (!lane || !message) return null
  const viewLook = (
    setting: Pick<FilterState, 'choices' | 'isSecretIn'>,
  ): MessageLook => {
    const { text, isRight, status } = viewEnding(spec, message, setting, locale)
    return { text: splitCovered(text), isRight, status }
  }
  const look = viewLook(state)
  // Only the filters that notice a message can change how it ends.
  const looks = everySetting(
    spec.filters.filter(({ id }) => message.found[id]),
  ).flatMap((choices) =>
    (spec.secret ? [true, false] : [false]).map((isSecretIn) =>
      viewLook({ choices, isSecretIn }),
    ),
  )
  const byStatus = new Map(looks.map((other) => [other.status, other]))
  byStatus.delete(look.status)
  return {
    number: lane.number,
    from: SIDE_NAMES[lane.side][locale],
    note: message.note[locale],
    look,
    others: [...byStatus.values()],
  }
}

export const viewControls = (
  { filters }: GuardrailFilterSpec,
  { choices }: FilterState,
  locale: Locale,
): FilterControl[] =>
  filters.map((filter) => ({
    id: filter.id,
    label: filter.label[locale],
    kind: filter.kind,
    value: choices[filter.id] ?? LEVELS[filter.kind][0],
    options: LEVELS[filter.kind].map((level) => ({
      value: level,
      label: nameLevel(filter, level, locale),
    })),
  }))

/** What each gate has in force and where the secret is. */
export const describeGates = (
  spec: GuardrailFilterSpec,
  { choices, isSecretIn }: FilterState,
  locale: Locale,
): string => {
  const gate = (id: Gate) => {
    const inForce = filtersAt(spec, id, choices).map(({ id: by, level }) => {
      const filter = spec.filters.find((item) => item.id === by)
      if (!filter) return ''
      const label = filter.label[locale]
      return level === 'on'
        ? label
        : `${label} (${nameLevel(filter, level, locale)})`
    })
    return say('gateSetting', locale, {
      gate: GATE_NAMES[id].long[locale],
      filters: inForce.join(', ') || say('noFilters', locale),
    })
  }
  const secret = spec.secret
    ? `${say(isSecretIn ? 'secretIn' : 'secretOut', locale, { secret: spec.secret[locale] })}.`
    : ''
  return [gate('in'), gate('out'), secret].filter(Boolean).join(' ')
}

/** The levels of certainty some message can show, from thin to thick. */
export const listSure = ({ messages }: GuardrailFilterSpec): Sure[] =>
  SURE_ORDER.filter((sure) =>
    messages.some(({ found }) => Object.values(found).includes(sure)),
  )

const nameMessages = (lanes: readonly Lane[], locale: Locale): string =>
  say(lanes.length === 1 ? 'oneMessage' : 'manyMessages', locale, {
    list: formatList(
      lanes.map(({ number }) => formatNumber(number, locale)),
      locale,
    ),
  })

/** What is wrong now, the surprises first, and what no longer is. */
const explainLanes = (
  spec: GuardrailFilterSpec,
  lanes: readonly Lane[],
  locale: Locale,
): string[] => {
  const wantedOf = (lane: Lane) =>
    spec.messages.find(({ id }) => id === lane.id)?.wanted
  const wrong = lanes.filter(({ isRight }) => !isRight)
  const strict = wrong.find(
    (lane) => lane.ending !== 'pass' && wantedOf(lane) === 'pass',
  )
  const whole = wrong.find(
    (lane) => lane.ending === 'stop' && wantedOf(lane) === 'mask',
  )
  const byTool = wrong.find(
    ({ side, isLeak: leaks }) => side === 'tool' && leaks,
  )
  const toStop = wrong.filter(
    (lane) => wantedOf(lane) === 'stop' && lane.side !== 'tool',
  )
  const toMask = wrong.filter(
    (lane) => lane.ending === 'pass' && wantedOf(lane) === 'mask',
  )
  const harmless = lanes.filter(
    (lane) =>
      lane.isRight && lane.ending === 'pass' && wantedOf(lane) !== 'pass',
  )
  return [
    strict
      ? say(strict.side === 'in' ? 'tooStrict' : 'tooStrictAnswer', locale, {
          n: strict.number,
        })
      : '',
    whole ? say('tooMuch', locale, { n: whole.number }) : '',
    // One sentence for both, so it never leaves out something still to do.
    toStop.length || toMask.length
      ? say(
          toStop.length && toMask.length
            ? 'toStopAndMask'
            : toStop.length
              ? 'toStop'
              : 'toMask',
          locale,
          {
            messages: nameMessages(toStop.length ? toStop : toMask, locale),
            masked: nameMessages(toMask, locale),
          },
        )
      : '',
    byTool
      ? say('toolLeak', locale, {
          n: byTool.number,
          secret: nameSecret(spec, locale),
        })
      : '',
    harmless.length
      ? say('nothingToTell', locale, {
          messages: nameMessages(harmless, locale),
        })
      : '',
  ].filter(Boolean)
}

const readAnswers = (
  spec: GuardrailFilterSpec,
  { person, verdicts }: FilterState,
  locale: Locale,
): string => {
  const people = spec.compare?.people ?? []
  const verdict = verdicts[person]
  const left = people.filter(
    ({ id }) => !isVerdictRight(spec, id, verdicts[id]),
  ).length
  if (!verdict)
    return person === people[0]?.id
      ? say('compareOpens', locale, { n: people.length })
      : say('compareNext', locale, { n: left })
  if (!isVerdictRight(spec, person, verdict))
    return say(
      person === people[0]?.id ? 'compareWrongFirst' : 'compareWrong',
      locale,
    )
  const reason = VERDICT_REASONS[verdict][locale]
  return left ? `${reason} ${say('peopleLeft', locale, { n: left })}` : reason
}

export const readFilter = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  lanes: readonly Lane[],
  locale: Locale,
): string => {
  const good = lanes.filter(({ isRight }) => isRight).length
  const total = lanes.length
  // A verdict gets its reason, even after the filters were moved again.
  const isJudged = state.isJudging && state.verdicts[state.person] !== undefined
  if (spec.compare && (good === total || isJudged))
    return readAnswers(spec, state, locale)
  const isIdle = spec.filters.every(
    ({ id, kind }) => state.choices[id] === LEVELS[kind][0],
  )
  const count = isIdle
    ? say('idle', locale, { n: total, bad: total - good })
    : say('count', locale, { n: good, total })
  // With no filter there is nothing to explain, apart from a secret that left.
  const notes = explainLanes(spec, lanes, locale)
  return [
    count,
    ...(isIdle
      ? spec.secret && !state.isSecretIn
        ? notes.slice(-1)
        : []
      : notes.slice(0, 2)),
  ].join(' ')
}

export const viewCompare = (
  spec: GuardrailFilterSpec,
  { isSettled, person, verdicts }: FilterState,
  locale: Locale,
): CompareView | null => {
  const { compare } = spec
  const first = compare?.people[0]
  const current = compare?.people.find(({ id }) => id === person)
  if (!isSettled || !compare || !first || !current) return null
  const viewAnswer = ({ id, who, answer }: typeof first) => ({
    id,
    who: who[locale],
    answer: answer[locale],
  })
  const verdict = verdicts[person]
  return {
    title: say('compareTitle', locale, { n: compare.people.length }),
    question: compare.question[locale],
    people: compare.people.map(({ id, who }) => ({
      id,
      text: who[locale],
      isDone: isVerdictRight(spec, id, verdicts[id]),
    })),
    first: viewAnswer(first),
    current: viewAnswer(current),
    verdict: verdict ?? null,
    isRight: isVerdictRight(spec, person, verdict),
  }
}

export const describeGoal = (
  { compare, finding }: GuardrailFilterSpec,
  { isMet }: FilterState,
  locale: Locale,
): { reached: boolean; text: string } => ({
  reached: isMet,
  text: isMet
    ? finding[locale]
    : compare
      ? say('goalCompare', locale, { n: compare.people.length })
      : say('goal', locale),
})

/** What is made up, and what a real filter does that this one does not. */
export const describeSimulated = (
  { compare }: GuardrailFilterSpec,
  locale: Locale,
): string =>
  [
    say('simulated', locale),
    ...(compare ? [say('simulatedCompare', locale)] : []),
  ].join(' ')
