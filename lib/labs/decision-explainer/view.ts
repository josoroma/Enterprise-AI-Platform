import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  DECISION_EXPLAINER_TEXT as TEXT,
  FRAMES,
  MANY_TRIES,
  REASON_NAMES,
  REASONS,
} from '@/lib/labs/decision-explainer/constants'
import {
  drawBox,
  type DrawingWords,
} from '@/lib/labs/decision-explainer/geometry'
import type {
  ControlView,
  ExplainerState,
  ExplainerView,
  FixedView,
  Frame,
  Input,
  Values,
} from '@/lib/labs/decision-explainer/types'
import {
  biggestLoss,
  changedInputs,
  guessRange,
  isYes,
  missingPoints,
  pointsOf,
  scoreOf,
} from '@/lib/labs/decision-explainer/utils'
import type { DecisionExplainerSpec } from '@/lib/labs/schema'

/** Points can have a half, and a sum of them carries no rounding noise. */
const points = (value: number, locale: Locale): string => {
  const size = Math.round(Math.abs(value) * 100) / 100
  return formatNumber(size, locale, String(size).split('.')[1]?.length)
}

/** With a real minus sign, as long as the plus. */
const signed = (value: number, locale: Locale): string =>
  `${value < 0 ? '−' : value > 0 ? '+' : ''}${points(value, locale)}`

const rangeText = (
  { from, to }: { from: number; to: number },
  locale: Locale,
  write = signed,
): string =>
  fillText(TEXT.range[locale], {
    from: write(from, locale),
    to: write(to, locale),
  })

const valueText = (
  input: Input,
  value: number | boolean | undefined,
  locale: Locale,
): string => {
  if (input.kind === 'fixed') return input.shows[locale]
  return input.kind === 'number'
    ? formatNumber(Number(value ?? input.value), locale)
    : TEXT[(value ?? input.value) ? 'yes' : 'no'][locale]
}

/** "2", or "2 → 4" once it is not what the case had. */
const changeText = (input: Input, values: Values, locale: Locale): string => {
  const now = valueText(input, values[input.id], locale)
  const before = valueText(input, undefined, locale)
  return now === before ? now : `${before} → ${now}`
}

const pointsText = (input: Input, values: Values, locale: Locale): string => {
  const missing = missingPoints(input, values)
  return missing
    ? fillText(TEXT.zeroOf[locale], { points: points(missing, locale) })
    : signed(pointsOf(input, values), locale)
}

const guessText = (input: Input, values: Values, locale: Locale): string => {
  const missing = missingPoints(input, values)
  if (missing)
    return fillText(TEXT.zeroOf[locale], {
      points: rangeText(guessRange(missing), locale, points),
    })
  const real = pointsOf(input, values)
  return real ? rangeText(guessRange(real), locale) : signed(0, locale)
}

const outcomeOf = (
  { outcomes }: DecisionExplainerSpec,
  yes: boolean,
  locale: Locale,
): string => outcomes[yes ? 'yes' : 'no'][locale]

const enoughText = (spec: DecisionExplainerSpec, locale: Locale): string =>
  fillText(TEXT.enough[locale], {
    outcome: outcomeOf(spec, true, locale),
    threshold: formatNumber(spec.threshold, locale),
  })

const wordsFor = (
  spec: DecisionExplainerSpec,
  { values }: ExplainerState,
  locale: Locale,
): DrawingWords => {
  const score = scoreOf(spec.inputs, values)
  const short = points(spec.threshold - score, locale)
  return {
    nameOf: ({ label }) => label[locale],
    valueOf: (input) => valueText(input, values[input.id], locale),
    changeOf: (input) => changeText(input, values, locale),
    pointsOf: (input) => pointsText(input, values, locale),
    guessOf: (input) => guessText(input, values, locale),
    enough: enoughText(spec, locale),
    score: score < 0 ? signed(score, locale) : points(score, locale),
    short:
      short === '1'
        ? TEXT.shortByOne[locale]
        : fillText(TEXT.short[locale], { points: short }),
    outcome: outcomeOf(spec, isYes(spec, values), locale),
  }
}

/** With the reasons closed, only what went in and what came out. */
const describeBox = (
  spec: DecisionExplainerSpec,
  { values, reasons }: ExplainerState,
  words: DrawingWords,
  locale: Locale,
): string => {
  const facts = spec.inputs.map((input) =>
    fillText(TEXT[reasons === 'none' ? 'fact' : 'factWithPoints'][locale], {
      label: input.label[locale],
      value: valueText(input, values[input.id], locale),
      points:
        reasons === 'exact' ? words.pointsOf(input) : words.guessOf(input),
    }),
  )
  const box = {
    none: TEXT.closedBox,
    exact: TEXT.openBox,
    approximate: TEXT.scannedBox,
  }[reasons]
  return fillText(box[locale], {
    facts: facts.join('; '),
    score: words.score,
    enough: words.enough,
    outcome: words.outcome,
  })
}

const readClosed = (
  spec: DecisionExplainerSpec,
  { values, tries }: ExplainerState,
  outcome: string,
  locale: Locale,
): string => {
  const changed = changedInputs(spec.inputs, values).length
  const text = isYes(spec, values)
    ? changed === 1
      ? TEXT.luckyOne
      : TEXT.luckyMany
    : tries >= MANY_TRIES
      ? TEXT.manyTries
      : tries > 0
        ? TEXT.noEffect
        : TEXT.closed
  return fillText(text[locale], { outcome, tries, changed })
}

/** Why a yes is not the one the challenge asks for, or what made it one. */
const readChanges = (
  spec: DecisionExplainerSpec,
  { values, isMet }: ExplainerState,
  locale: Locale,
): string => {
  const changed = changedInputs(spec.inputs, values)
  const [first] = changed
  if (!first) return ''
  const text =
    changed.length === 1
      ? TEXT.changedOne
      : isMet
        ? TEXT.changedMany
        : TEXT.goalWantsOne
  return fillText(text[locale], {
    changed: changed.length,
    input: first.label[locale],
  })
}

const readExact = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
  outcome: string,
  locale: Locale,
): string => {
  const score = scoreOf(spec.inputs, state.values)
  const values = {
    score: score < 0 ? signed(score, locale) : points(score, locale),
    threshold: formatNumber(spec.threshold, locale),
    outcome,
    input: biggestLoss(spec.inputs, state.values)?.label[locale] ?? '',
  }
  return isYes(spec, state.values)
    ? `${fillText(TEXT.passed[locale], values)} ${readChanges(spec, state, locale)}`
    : fillText(TEXT.exact[locale], values)
}

/** A range without its sign: the verb already says which way it goes. */
const readGuess = (input: Input, values: Values, locale: Locale): string => {
  const real = pointsOf(input, values)
  if (!real) return TEXT.approximate[locale]
  const { from, to } = guessRange(Math.abs(real))
  return fillText(TEXT[real < 0 ? 'takesAway' : 'adds'][locale], {
    input: input.label[locale],
    from: points(from, locale),
    to: points(to, locale),
  })
}

const readApproximate = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
  outcome: string,
  locale: Locale,
): string => {
  const moved = spec.inputs.find(({ id }) => id === state.moved)
  const isShortOfGoal =
    !state.isMet &&
    isYes(spec, state.values) &&
    changedInputs(spec.inputs, state.values).length > 1
  const text = isShortOfGoal
    ? readChanges(spec, state, locale)
    : moved
      ? readGuess(moved, state.values, locale)
      : TEXT.approximate[locale]
  return `${fillText(TEXT.answer[locale], { outcome })} ${text}`
}

const viewControls = (
  { inputs }: DecisionExplainerSpec,
  { values, reasons }: ExplainerState,
  locale: Locale,
): ControlView[] =>
  inputs.flatMap((input): ControlView[] => {
    if (!input.canChange || input.kind === 'fixed') return []
    const value = values[input.id] ?? input.value
    const fact = {
      id: input.id,
      label: input.label[locale],
      note: reasons === 'none' ? null : input.note[locale],
    }
    return input.kind === 'number'
      ? [
          {
            ...fact,
            kind: 'number',
            value: Number(value),
            min: input.min,
            max: input.max,
            display: valueText(input, value, locale),
          },
        ]
      : [{ ...fact, kind: 'yes-no', isOn: Boolean(value) }]
  })

const viewFixed = (
  { inputs }: DecisionExplainerSpec,
  { reasons }: ExplainerState,
  locale: Locale,
): FixedView[] =>
  inputs
    .filter(({ canChange }) => !canChange)
    .map((input) => ({
      id: input.id,
      label: input.label[locale],
      value: valueText(input, undefined, locale),
      note: reasons === 'none' ? null : input.note[locale],
    }))

export const viewExplainer = (
  spec: DecisionExplainerSpec,
  state: ExplainerState,
  locale: Locale,
): ExplainerView => {
  const { values, reasons, answers, isMet } = state
  const words = wordsFor(spec, state, locale)
  const read = {
    none: readClosed,
    exact: readExact,
    approximate: readApproximate,
  }[reasons]
  const draw = (frame: Frame) => drawBox(spec, state, frame, words)
  return {
    drawing: {
      drawings: {
        small: draw(FRAMES.small),
        narrow: draw(FRAMES.narrow),
        wide: draw(FRAMES.wide),
      },
      description: describeBox(spec, state, words, locale),
      reasons,
      isYes: isYes(spec, values),
      answers,
    },
    reasons: {
      value: reasons,
      options: REASONS.map((value) => ({
        value,
        label: REASON_NAMES[value][locale],
      })),
    },
    controls: viewControls(spec, state, locale),
    fixed: viewFixed(spec, state, locale),
    isAtStart: changedInputs(spec.inputs, values).length === 0,
    goal: {
      reached: isMet,
      text: isMet ? spec.finding[locale] : TEXT.goal[locale],
    },
    reading: read(spec, state, words.outcome, locale),
  }
}
