import {
  BANDS,
  CONFIDENCE,
  ENOUGH,
  PER_GROUP,
} from '@/lib/labs/confidence-review/constants'
import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import type {
  Group,
  GroupRun,
  Mark,
  Reach,
  ReviewState,
  Run,
  Sample,
  Tone,
} from '@/lib/labs/confidence-review/types'

const sumOf = (values: readonly number[]): number =>
  values.reduce((sum, value) => sum + value, 0)

/** The band that starts at a confidence. Past the last one, none passes. */
export const bandAt = (confidence: number): number =>
  (confidence - CONFIDENCE.min) / CONFIDENCE.step

export const confidenceAt = (band: number): number =>
  CONFIDENCE.min + band * CONFIDENCE.step

export const weeklyTotal = ({ groups }: ConfidenceReviewSpec): number =>
  sumOf(groups.map(({ volume }) => volume))

/** Both samples cost the same: 50 for each group there is. */
export const sampleSize = ({ groups }: ConfidenceReviewSpec): number =>
  groups.length * PER_GROUP

/** The 50 checked in a group of its own, from the lowest confidence up. */
export const marksOf = ({ bands }: Group): Mark[] =>
  bands.flatMap(([right, wrong], band) => [
    ...Array.from({ length: right }, () => ({ band, isRight: true })),
    ...Array.from({ length: wrong }, () => ({ band, isRight: false })),
  ])

/**
 * What a group gets in a sample of everything: its share of the week, taken at
 * even steps so it always comes out the same.
 */
export const drawRandom = (
  spec: ConfidenceReviewSpec,
  group: Group,
): Mark[] => {
  const marks = marksOf(group)
  const length = Math.round(
    (sampleSize(spec) * group.volume) / weeklyTotal(spec),
  )
  return Array.from({ length }, (_, index) =>
    Math.floor(((index + 0.5) / length) * marks.length),
  ).flatMap((at) => marks[at] ?? [])
}

export const startReview = ({ start }: ConfidenceReviewSpec): ReviewState => ({
  sample: 'random',
  reach: 'all',
  shared: start,
  own: null,
  isUsed: false,
  isDone: false,
})

export const thresholdOf = (
  { reach, shared, own }: ReviewState,
  { id }: Group,
): number => (reach === 'all' ? shared : (own?.[id] ?? shared))

export const chooseSample = (
  state: ReviewState,
  sample: Sample,
): ReviewState => ({ ...state, sample, isUsed: false })

/** The first time they are separated, each group keeps the shared threshold. */
export const chooseReach = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  reach: Reach,
): ReviewState => ({
  ...state,
  reach,
  own:
    state.own ??
    (reach === 'own'
      ? Object.fromEntries(spec.groups.map(({ id }) => [id, state.shared]))
      : null),
  isUsed: false,
})

/** While there is one for all, moving any of them moves the others. */
export const setThreshold = (
  state: ReviewState,
  id: string,
  threshold: number,
): ReviewState =>
  state.reach === 'all'
    ? { ...state, shared: threshold, isUsed: false }
    : { ...state, own: { ...state.own, [id]: threshold }, isUsed: false }

const runGroup = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
  group: Group,
): GroupRun => {
  const truth = marksOf(group)
  const drawn = state.sample === 'each' ? truth : drawRandom(spec, group)
  const isSeen = drawn.length >= ENOUGH
  // After a week the mistakes nobody looked for have come to light.
  const isLate = !isSeen && state.isUsed
  const isKnown = isSeen || isLate
  const checked = isLate ? truth : drawn
  const threshold = thresholdOf(state, group)
  const isPassing = ({ band }: Mark) => band >= bandAt(threshold)
  // Every field comes with its confidence, so how many pass is always known.
  const passed = (truth.filter(isPassing).length * group.volume) / truth.length
  const passing = checked.filter(isPassing)
  const share =
    passing.length === 0
      ? 0
      : passing.filter(({ isRight }) => !isRight).length / passing.length
  const tone: Tone =
    passed === 0 || (isKnown && share * 100 <= spec.limit)
      ? 'good'
      : isKnown
        ? 'bad'
        : 'unknown'
  const reviewed = group.volume - passed
  return {
    group,
    threshold,
    checked,
    right: checked.filter(({ isRight }) => isRight).length,
    isLate,
    tone,
    passed,
    wrong: Math.round(share * passed),
    share,
    reviewed,
    hours: reviewed / spec.perHour,
  }
}

export const runReview = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
): Run => {
  const groups = spec.groups.map((group) => runGroup(spec, state, group))
  const hours = sumOf(groups.map((run) => run.hours))
  const isOver = hours > spec.hours
  return {
    groups,
    // A sample of everything has each group in proportion. One with the same
    // number of each has to be weighed by how many there are.
    average:
      sumOf(
        spec.groups.map((group) => {
          const marks =
            state.sample === 'each' ? marksOf(group) : drawRandom(spec, group)
          const right = marks.filter(({ isRight }) => isRight).length
          return state.sample === 'each'
            ? (right / marks.length) * group.volume
            : right
        }),
      ) / (state.sample === 'each' ? weeklyTotal(spec) : sampleSize(spec)),
    hours,
    isOver,
    isMet:
      state.sample === 'each' &&
      !isOver &&
      groups.every(({ tone }) => tone === 'good'),
  }
}

export const applyThresholds = (
  spec: ConfidenceReviewSpec,
  state: ReviewState,
): ReviewState => ({
  ...state,
  isUsed: true,
  isDone: state.isDone || runReview(spec, state).isMet,
})

/** Every place a threshold can be. */
export const THRESHOLDS: readonly number[] = Array.from(
  { length: BANDS + 1 },
  (_, band) => confidenceAt(band),
)

export const isAtStart = (
  { start }: ConfidenceReviewSpec,
  { sample, reach, shared, own, isUsed }: ReviewState,
): boolean =>
  sample === 'random' &&
  reach === 'all' &&
  shared === start &&
  own === null &&
  !isUsed
