import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { OFF } from '@/lib/labs/constants'
import {
  MAX_VERSIONS,
  PLAIN_ON,
  PROMPT_TESTS_TEXT,
} from '@/lib/labs/prompt-tests/constants'
import type {
  CaseView,
  Change,
  ChangeView,
  Column,
  PromptCase,
  PromptChange,
  PromptTestsView,
  Result,
  Said,
  TestsState,
} from '@/lib/labs/prompt-tests/types'
import {
  canPublish,
  changeOf,
  countPassing,
  isGood,
  isWaiting,
  judge,
  liveRun,
  nextVersion,
  promptSize,
  publishedRuns,
  runBefore,
  versionLike,
} from '@/lib/labs/prompt-tests/utils'
import type { PromptTestsSpec } from '@/lib/labs/schema'

type Key = keyof typeof PROMPT_TESTS_TEXT

const say = (
  key: Key,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => fillText(pick(PROMPT_TESTS_TEXT[key], locale), values)

const plain = (text: string): Said[] => [{ text }]

/** With versions, what the reader writes is the draft of the next one. */
const namePrompt = (
  { versions }: Pick<PromptTestsSpec, 'versions'>,
  locale: Locale,
): string => say(versions ? 'draftPrompt' : 'prompt', locale)

/** Puts pieces of text, which can have a language, into the slots of another. */
export const fillSaid = (
  text: string,
  values: Record<string, readonly Said[]>,
): Said[] =>
  text
    .split(/\{(\w+)\}/)
    .flatMap((piece, index) =>
      index % 2 === 0 ? plain(piece) : (values[piece] ?? plain(`{${piece}}`)),
    )
    .filter((said) => said.text !== '')

const saidCase = (text: PromptCase['text'], locale: Locale): Said => ({
  text: pick(text, locale),
  lang: text.lang,
})

/**
 * One or two cases by their text, without the period that would end it in the
 * middle of a sentence. More are only counted.
 */
const nameCases = (cases: readonly PromptCase[], locale: Locale): Said[] => {
  if (cases.length > 2)
    return plain(say('someCases', locale, { n: cases.length }))
  return cases.flatMap(({ text }, index) => {
    const said = saidCase(text, locale)
    return [
      ...(index > 0 ? plain(say('and', locale)) : []),
      ...fillSaid(pick(PROMPT_TESTS_TEXT.quoted, locale), {
        text: [{ ...said, text: said.text.replace(/\.$/, '') }],
      }),
    ]
  })
}

/** A setting and the state it goes to, unless that only says it is on. */
const nameOption = (
  { label, options }: PromptChange,
  value: string,
  locale: Locale,
): string => {
  const option = options.find(({ id }) => id === value)
  const name = option ? pick(option.label, locale) : ''
  return name === '' || PLAIN_ON.includes(name)
    ? pick(label, locale)
    : say('choice', locale, { label: pick(label, locale), option: name })
}

const describeNoEffect = (
  spec: PromptTestsSpec,
  state: TestsState,
  a: number,
  b: number,
  locale: Locale,
): string => {
  const before = runBefore(state)?.choices ?? {}
  const changed = spec.changes.filter(
    ({ id }) => before[id] !== state.latest.choices[id],
  )
  const [only, another] = changed
  const value = only ? (state.latest.choices[only.id] ?? OFF) : OFF
  if (only && !another && before[only.id] === OFF)
    return say('noEffect', locale, {
      change: say('quoted', locale, { text: nameOption(only, value, locale) }),
      n: formatNumber(b - a, locale),
    })
  if (a === b) return say('noEffectSame', locale)
  return say(b > a ? 'noEffectMore' : 'noEffectLess', locale, {
    prompt: namePrompt(spec, locale),
    a: formatNumber(a, locale),
    b: formatNumber(b, locale),
  })
}

/** What the latest run fixed and broke, next to the run before it. */
const describeRun = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): Said[] => {
  const { cases, changes, base, readable } = spec
  const before = runBefore(state)
  const now = judge(spec, state.latest.choices)
  const total = cases.length
  if (readable && now.includes('unreadable'))
    return plain(
      say('unusable', locale, {
        n: now.filter((mark) => mark !== 'fail').length,
        total,
        problem: pick(readable.problem, locale),
      }),
    )
  if (!before) return []
  const then = judge(spec, before.choices)
  const changedTo = (change: Change) =>
    cases.filter(
      (_, index) => changeOf(then[index], now[index] ?? 'fail') === change,
    )
  const fixed = changedTo('fixed')
  const broken = changedTo('broken')
  const a = promptSize(base.tokens, changes, before.choices)
  const b = promptSize(base.tokens, changes, state.latest.choices)
  if (fixed.length + broken.length === 0)
    return plain(describeNoEffect(spec, state, a, b, locale))
  const key =
    broken.length === 0 ? 'better' : fixed.length === 0 ? 'worse' : 'mixed'
  return fillSaid(pick(PROMPT_TESTS_TEXT[key], locale), {
    fixed: nameCases(fixed, locale),
    broken: nameCases(broken, locale),
    prompt: plain(namePrompt(spec, locale)),
    a: plain(formatNumber(a, locale)),
    b: plain(formatNumber(b, locale)),
  })
}

/** The application goes back to a version when it has used a newer one. */
const describeLive = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): string =>
  say(
    (state.live ?? 0) < (state.newestLive ?? 0) ? 'wentBack' : 'wentOn',
    locale,
    {
      n: state.live ?? 0,
      passing: countPassing(judge(spec, liveRun(state)?.choices ?? {})),
      total: spec.cases.length,
    },
  )

const describeStart = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): string => {
  const { version, choices } = state.latest
  const n = countPassing(judge(spec, choices))
  const total = spec.cases.length
  return [
    ...(version === null ? [] : [say('copyOf', locale, { n: version })]),
    say('passCount', locale, { n, total }),
    ...(n === total ? [] : [say('openFailing', locale)]),
  ].join(' ')
}

const describeEdit = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): string => {
  const { base, changes } = spec
  const { latest, draft, live } = state
  const like = versionLike(state, draft)
  const [a, b] = [latest.choices, draft].map((choices) =>
    formatNumber(promptSize(base.tokens, changes, choices), locale),
  )
  const values = { prompt: namePrompt(spec, locale), a: a ?? '', b: b ?? '' }
  return [
    // A version has run already, so its results are known.
    ...(like === null
      ? [
          say(a === b ? 'editedSameSize' : 'edited', locale, values),
          say('unknown', locale),
        ]
      : [say('editedLike', locale, { ...values, n: like })]),
    ...(live === null ? [] : [say('stillUses', locale, { n: live })]),
  ].join(' ')
}

/** The line under the drawing, about the last thing the reader did. */
export const describeState = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): Said[] => {
  const { did, latest, live } = state
  if (did === 'live') return plain(describeLive(spec, state, locale))
  if (did === 'publish')
    return plain(
      [
        say('published', locale, { n: latest.version ?? 0 }),
        say('stillUses', locale, { n: live ?? 0 }),
      ].join(' '),
    )
  if (isWaiting(state)) return plain(describeEdit(spec, state, locale))
  // The reader has not run anything, or took back the only change.
  if (latest.version !== null || !runBefore(state))
    return plain(describeStart(spec, state, locale))
  const like = versionLike(state, latest.choices)
  return [
    ...(like === null
      ? []
      : plain(`${say('likeVersion', locale, { n: like })} `)),
    ...describeRun(spec, state, locale),
  ]
}

export const describeGoal = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): PromptTestsView['goal'] => {
  if (state.met) return { reached: true, text: pick(spec.finding, locale) }
  const { versions, cases } = spec
  if (!versions)
    return {
      reached: false,
      text: say('goal', locale, { total: cases.length }),
    }
  const ready = publishedRuns(state).find(({ choices }) =>
    isGood(spec, choices),
  )
  const hint = ready?.version
    ? say('toUse', locale, { n: ready.version })
    : canPublish(state) && isGood(spec, state.draft)
      ? say('toPublish', locale)
      : nextVersion(state) > MAX_VERSIONS
        ? say('noRoom', locale, { n: MAX_VERSIONS })
        : undefined
  return {
    reached: false,
    text: say('goalVersions', locale, {
      wanted: pick(versions.wanted.label, locale),
    }),
    hint,
  }
}

/** The drawing in words, for who does not see it. */
export const describeDrawing = (
  columns: readonly Column[],
  locale: Locale,
): string => {
  const runs = columns.map(
    ({ id, label, marks, size, isWaiting: waiting, passing }) => {
      const failing = marks.flatMap((mark, index) =>
        mark === 'pass' ? [] : [index + 1],
      )
      // A bare number, or a run between two versions, needs a name here.
      const name = /\D/.test(label)
        ? label
        : say('runNumber', locale, { n: id })
      const values = { label: name, tokens: size }
      return waiting
        ? say('drawnWaiting', locale, values)
        : say('drawnRun', locale, {
            ...values,
            n: passing,
            total: marks.length,
            failing:
              failing.length === 0
                ? ''
                : say('drawnFailing', locale, { cases: failing.join(', ') }),
          })
    },
  )
  const live = columns.find(({ isLive }) => isLive)?.version
  return [
    say('drawing', locale, { runs: runs.join(' ') }),
    ...(live ? [say('drawnLive', locale, { n: live })] : []),
  ].join(' ')
}

/** An answer nobody can read is right somewhere inside a longer text. */
const introOf = (result: Result, isOld: boolean): Key => {
  if (result === 'unreadable')
    return isOld ? 'answerAmongBefore' : 'answerAmong'
  return isOld ? 'answerBefore' : 'answer'
}

export const viewCase = (
  spec: PromptTestsSpec,
  state: TestsState,
  index: number,
  locale: Locale,
): Omit<CaseView, 'onToggle'> | null => {
  const item = spec.cases[index]
  const now = judge(spec, state.latest.choices)[index]
  if (!item || !now) return null
  const before = runBefore(state)
  const waiting = isWaiting(state)
  const isCompared = !waiting && state.latest.version === null && before
  return {
    id: item.id,
    text: saidCase(item.text, locale),
    mark: waiting ? 'waiting' : now,
    change: isCompared
      ? changeOf(judge(spec, before.choices)[index], now)
      : null,
    isOpen: state.open === item.id,
    intro: say(introOf(now, waiting), locale),
    answer: saidCase(now === 'fail' ? item.wrong : item.right, locale),
    expected: now === 'fail' ? saidCase(item.right, locale) : null,
    reason: pick(
      now === 'unreadable' && spec.readable ? spec.readable.problem : item.why,
      locale,
    ),
    answerMark: now,
  }
}

export const viewChange = (
  change: PromptChange,
  value: string,
  locale: Locale,
): Omit<ChangeView, 'onValueChange'> => {
  const [only, another] = change.options
  const isSwitch = only !== undefined && another === undefined
  return {
    id: change.id,
    label: isSwitch
      ? nameOption(change, only.id, locale)
      : pick(change.label, locale),
    value,
    options: [
      { value: OFF, label: say('leaveOut', locale) },
      ...change.options.map(({ id, label }) => ({
        value: id,
        label: pick(label, locale),
      })),
    ],
    isSwitch,
  }
}

/** The whole text the model gets, in the order it is written. */
export const viewPrompt = (
  spec: PromptTestsSpec,
  { draft }: TestsState,
  locale: Locale,
): PromptTestsView['prompt'] => {
  const { base, changes, perDay } = spec
  const tokens = promptSize(base.tokens, changes, draft)
  return {
    title: namePrompt(spec, locale),
    size: say('tokens', locale, { n: formatNumber(tokens, locale) }),
    perDay: perDay
      ? say('perDay', locale, {
          n: formatNumber(perDay, locale),
          tokens: formatNumber(perDay * tokens, locale),
        })
      : null,
    lines: [
      { id: 'base', text: pick(base.text, locale), isBase: true },
      ...changes.flatMap(({ id, options }) => {
        const option = options.find((item) => item.id === draft[id])
        return option
          ? [{ id, text: pick(option.text, locale), isBase: false }]
          : []
      }),
    ],
  }
}

/** The team left a note with its versions. The others are the reader's. */
export const describeVersion = (
  { versions }: PromptTestsSpec,
  { live }: TestsState,
  locale: Locale,
): string =>
  pick(
    versions?.published[(live ?? 0) - 1]?.note ?? PROMPT_TESTS_TEXT.yours,
    locale,
  )
