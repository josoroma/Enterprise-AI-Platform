import { fillText } from '@/lib/i18n/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { formatNumber } from '@/lib/format/utils'
import {
  CHOICE_TEXT,
  CHOICES,
  CONFLICT_FIELD,
  COSTS,
  READINGS,
  RETRY_LOOP_TEXT,
} from '@/lib/labs/retry-loop/constants'
import type { RetryLoopSpec } from '@/lib/labs/retry-loop/schema'
import type {
  BlockView,
  Choice,
  ChoiceView,
  DrawingView,
  FieldView,
  Mark,
  RetryCase,
  RetryState,
  Tone,
  VerdictView,
} from '@/lib/labs/retry-loop/types'

const SAY = RETRY_LOOP_TEXT

const say = (
  key: keyof typeof SAY,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(SAY[key][locale], values)

export const startRetry = ({ cases }: RetryLoopSpec): RetryState => ({
  caseId: cases[0]?.id ?? '',
  sent: {},
})

/** A slip is worth a retry that says what it was. The rest needs a person. */
export const rightChoice = ({ cause }: RetryCase): Choice =>
  cause === 'slip' ? 'exact' : 'person'

const sentIn = ({ sent }: RetryState, id: string): readonly Choice[] =>
  sent[id] ?? []

export const isSolved = (state: RetryState, item: RetryCase): boolean =>
  sentIn(state, item.id).at(-1) === rightChoice(item)

/** The case on screen. A case id that is not there shows the first one. */
export const currentCase = (
  { cases }: RetryLoopSpec,
  { caseId }: RetryState,
): RetryCase => {
  const found = cases.find(({ id }) => id === caseId) ?? cases[0]
  if (!found) throw new Error('A retry-loop lab has no cases')
  return found
}

/** Does it, unless the case is solved, which ends it. */
export const choose = (
  spec: RetryLoopSpec,
  state: RetryState,
  choice: Choice,
): RetryState => {
  const item = currentCase(spec, state)
  if (isSolved(state, item)) return state
  return {
    ...state,
    sent: { ...state.sent, [item.id]: [...sentIn(state, item.id), choice] },
  }
}

export const toneOf = (item: RetryCase, choice: Choice | undefined): Tone => {
  if (!choice) return 'start'
  if (choice === rightChoice(item)) return 'good'
  return choice !== 'person' && item[choice].untrue ? 'false' : 'bad'
}

const retriesIn = (choices: readonly Choice[]): number =>
  choices.filter((choice) => choice !== 'person').length

/** Every request after the first of each case, in the order of the cases. */
export const listBlocks = (
  { cases }: RetryLoopSpec,
  state: RetryState,
): BlockView[] =>
  cases.flatMap((item) =>
    sentIn(state, item.id)
      .filter((choice) => choice !== 'person')
      .map((choice) => ({
        tokens: COSTS[choice],
        isUseful: choice === rightChoice(item),
      })),
  )

/** What the fields say after a choice. A person gets the first attempt. */
const viewFields = (
  item: RetryCase,
  choice: Choice | undefined,
  locale: Locale,
): FieldView[] => {
  const attempt =
    choice === undefined || choice === 'person' ? null : item[choice]
  const isFixed = toneOf(item, choice) === 'good' && attempt !== null
  return item.fields.map(({ id, name, from, value }) => {
    const changed = attempt?.values?.[id]
    const isWrong = attempt?.untrue
      ? attempt.untrue.includes(id)
      : !isFixed && id === item.flag
    const mark: Mark | null = isWrong
      ? 'bad'
      : isFixed && changed !== undefined
        ? 'good'
        : null
    const line = item.document.findIndex((one) => one.id === from)
    return {
      id,
      name,
      value: (changed ?? value)[locale],
      from: line < 0 ? null : line,
      mark,
    }
  })
}

const linesOf = (text: Localized, locale: Locale): string[] =>
  text[locale].split('\n')

export const viewDrawing = (
  spec: RetryLoopSpec,
  state: RetryState,
  locale: Locale,
): DrawingView => {
  const item = currentCase(spec, state)
  const choices = sentIn(state, item.id)
  const choice = choices.at(-1)
  const isPerson = choice === 'person'
  const attempts = 1 + retriesIn(choices)
  const hasTried = choice === 'again' || choice === 'exact'
  const blocks = listBlocks(spec, state)
  const error = !choice
    ? item.error
    : choice === 'person'
      ? undefined
      : item[choice].error
  const tokens = (n: number) =>
    say('tokens', locale, { n: formatNumber(n, locale) })

  const view: Omit<DrawingView, 'description'> = {
    turn: `${item.id} ${choices.length}`,
    request: isPerson
      ? say('noRequest', locale)
      : say('request', locale, { n: attempts }),
    cost: isPerson ? '' : tokens(COSTS[choice ?? 'same']),
    pieces: [
      {
        id: 'document',
        lines: linesOf(SAY.document, locale),
        isSent: !isPerson,
      },
      { id: 'result', lines: linesOf(SAY.result, locale), isSent: hasTried },
      {
        id: 'error',
        lines: linesOf(choice === 'again' ? SAY.phrase : SAY.error, locale),
        isSent: hasTried,
      },
    ],
    isErrorSent: choice === 'exact',
    document: spec.document[locale],
    lines: item.document.map(({ id, label, value }) => ({
      id,
      label: label[locale],
      value: value[locale],
    })),
    elsewhere: item.elsewhere
      ? { name: item.elsewhere[locale], note: say('notSent', locale) }
      : null,
    isSplit: item.cause === 'conflict' && choice !== undefined,
    attempt: say('attempt', locale, { n: attempts }),
    under: attempts - 1,
    fields: viewFields(item, choice, locale),
    check: {
      by: isPerson ? 'person' : 'check',
      isPassed: error === undefined,
      text: isPerson
        ? item.person.does[locale]
        : (error?.[locale] ?? say('passes', locale)),
      code: isPerson && item.cause === 'conflict' ? CONFLICT_FIELD : null,
    },
    blocks,
    retries: say('retries', locale, { n: blocks.length }),
    total: tokens(blocks.reduce((sum, block) => sum + block.tokens, 0)),
  }
  return { ...view, description: describe(view, locale) }
}

/** The drawing in words, for a reader who does not see it. */
const describe = (
  view: Omit<DrawingView, 'description'>,
  locale: Locale,
): string => {
  const { pieces, lines, elsewhere, fields, check } = view
  const sent = pieces.filter(({ isSent }) => isSent)
  return say('drawing', locale, {
    request: view.request,
    pieces:
      sent.map((piece) => piece.lines.join(' ')).join(', ') ||
      say('nothing', locale),
    document: view.document,
    lines: [
      ...lines.map(({ label, value }) => `${label}: ${value}`),
      ...(elsewhere ? [`${elsewhere.name}: ${elsewhere.note}`] : []),
    ].join('; '),
    attempt: view.attempt,
    fields: fields
      .map(({ name, value, mark }) => {
        const field = `${name}: ${value}`
        if (!mark) return field
        return say(mark === 'good' ? 'fixed' : 'wrong', locale, { field })
      })
      .join('; '),
    check: [check.code, check.text].filter(Boolean).join('. '),
    retries: view.retries,
    total: view.total,
  })
}

export const viewVerdict = (
  spec: RetryLoopSpec,
  state: RetryState,
  locale: Locale,
): VerdictView => {
  const item = currentCase(spec, state)
  const choice = sentIn(state, item.id).at(-1)
  const tone = toneOf(item, choice)
  const word = () => {
    if (choice !== 'person') return say(tone, locale)
    return say(tone === 'good' ? 'stopped' : 'needless', locale)
  }
  return {
    tone,
    verdict: word(),
    why: choice ? item[choice].why[locale] : say('look', locale),
  }
}

/** What the two questions answer here: in the document, and said. */
export const readRetry = (
  spec: RetryLoopSpec,
  state: RetryState,
  locale: Locale,
): string => {
  const item = currentCase(spec, state)
  const choice = sentIn(state, item.id).at(-1)
  return choice ? READINGS[item.cause][choice][locale] : say('ask', locale)
}

export const viewChoices = (
  spec: RetryLoopSpec,
  state: RetryState,
  locale: Locale,
): ChoiceView[] => {
  const item = currentCase(spec, state)
  const choices = sentIn(state, item.id)
  return CHOICES.map((id) => {
    const isTried = choices.includes(id)
    const isRight = id === rightChoice(item)
    return {
      id,
      label: CHOICE_TEXT[id][locale],
      mark: isTried ? (isRight ? 'good' : 'bad') : null,
      said: isTried ? say(isRight ? 'worked' : 'failed', locale) : null,
    }
  })
}

export const viewGoal = (
  spec: RetryLoopSpec,
  state: RetryState,
  locale: Locale,
) => {
  const { cases, finding } = spec
  const done = cases.filter((item) => isSolved(state, item)).length
  const reached = done === cases.length
  const n = listBlocks(spec, state).length
  const least = cases.filter(({ cause }) => cause === 'slip').length
  const score = say(n === least ? 'exactly' : 'tooMany', locale, { n, least })
  return {
    reached,
    text: reached
      ? `${score} ${finding[locale]}`
      : say('goal', locale, { cases: cases.length, done }),
  }
}
