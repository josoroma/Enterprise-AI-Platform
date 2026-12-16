import {
  LABELS_TO_CHANGE,
  MAX_STEPS,
  RATE,
  START,
} from '@/lib/labs/boundary-trainer/constants'
import type {
  Axes,
  Axis,
  Example,
  TrainerState,
  Training,
} from '@/lib/labs/boundary-trainer/types'
import {
  isYes,
  type Point,
  type Row,
  trainLog,
  type Weights,
} from '@/lib/labs/learning'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

/** 0 is the middle of the axis and 1 a quarter of its length away. */
const scale = (value: number, { min, max }: Axis): number =>
  (value - (min + max) / 2) / ((max - min) / 4)

export const toRow = ({ x, y }: Point, axes: Axes): Row => [
  scale(x, axes.x),
  scale(y, axes.y),
]

export const countRight = (
  weights: Weights,
  examples: readonly Example[],
  axes: Axes,
): number =>
  examples.filter((item) => isYes(weights, toRow(item, axes)) === item.yes)
    .length

export const train = (
  examples: readonly Example[],
  axes: Axes,
  start: Weights = START,
): Weights[] =>
  trainLog(
    start,
    examples.map((item) => ({ row: toRow(item, axes), yes: item.yes })),
    RATE,
    MAX_STEPS,
  )

/** The examples with the labels the reader changed, by their position. */
export const relabel = (
  examples: readonly Example[],
  changed: readonly number[],
): Example[] =>
  examples.map((item, index) =>
    changed.includes(index) ? { ...item, yes: !item.yes } : item,
  )

/** The first step from which every example stays right, or -1. */
export const settledAt = (
  log: readonly Weights[],
  examples: readonly Example[],
  axes: Axes,
): number => {
  const isDone = log.map(
    (weights) => countRight(weights, examples, axes) === examples.length,
  )
  return isDone.at(-1) ? isDone.lastIndexOf(false) + 1 : -1
}

/** Which side of the line each example is on. */
const sidesOf = (
  weights: Weights,
  examples: readonly Example[],
  axes: Axes,
): string => examples.map((item) => isYes(weights, toRow(item, axes))).join()

/** The first step from which no example changes side. */
export const restsAt = (
  log: readonly Weights[],
  examples: readonly Example[],
  axes: Axes,
): number => {
  const sides = log.map((weights) => sidesOf(weights, examples, axes))
  return sides.map((item) => item === sides.at(-1)).lastIndexOf(false) + 1
}

/** The line the first examples give, at the step where it has them all right. */
const taughtBy = ({ axes, examples }: BoundaryTrainerSpec) => {
  const log = train(examples, axes)
  const step = Math.max(settledAt(log, examples, axes), 0)
  return { log, step, line: log[step] ?? START }
}

export const allExamples = ({
  examples,
  missing,
}: BoundaryTrainerSpec): Example[] => [
  ...examples,
  ...(missing?.examples ?? []),
]

/**
 * The line follows from what the reader chose. With the missing group, training
 * goes on from the line already learned.
 */
export const trainFor = (
  spec: BoundaryTrainerSpec,
  { step, changed, withBoth }: TrainerState,
): Training => {
  const { axes, examples } = spec
  const taught = withBoth
    ? { labeled: allExamples(spec), start: taughtBy(spec).line }
    : { labeled: relabel(examples, changed), start: START }
  const log = train(taught.labeled, axes, taught.start)
  const line = log[step] ?? taught.start
  return {
    log,
    line,
    restsAt: restsAt(log, taught.labeled, axes),
    mislearned: countRight(
      line,
      relabel(examples, changed).filter((_, index) => changed.includes(index)),
      axes,
    ),
  }
}

/** Without a missing group the line starts untaught; with one, taught by the first. */
export const startTrainer = (spec: BoundaryTrainerSpec): TrainerState => ({
  step: spec.missing ? taughtBy(spec).step : 0,
  isTesting: false,
  changed: [],
  withBoth: false,
  hasLearned: false,
  hasMislearned: false,
})

/** Marks what the reader has just reached. Nothing undoes it. */
export const judge = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
): TrainerState => {
  const { axes, examples, fresh, missing } = spec
  const { line, restsAt: rest, mislearned } = trainFor(spec, state)
  const isRight = (items: readonly Example[]) =>
    countRight(line, items, axes) === items.length
  return {
    ...state,
    hasLearned:
      state.hasLearned ||
      (missing
        ? state.withBoth && isRight(allExamples(spec))
        : state.isTesting &&
          state.changed.length === 0 &&
          isRight([...examples, ...fresh])),
    hasMislearned:
      state.hasMislearned ||
      (state.changed.length >= LABELS_TO_CHANGE &&
        state.step >= rest &&
        mislearned > 0),
  }
}

/** A changed label starts the training again. Changing it back removes it. */
export const toggleLabel = (
  state: TrainerState,
  index: number,
): TrainerState => ({
  ...state,
  step: 0,
  changed: state.changed.includes(index)
    ? state.changed.filter((item) => item !== index)
    : [...state.changed, index].sort((a, b) => a - b),
})

/** Trains with another set of examples, from the line the first one gave. */
export const chooseGroups = (
  spec: BoundaryTrainerSpec,
  state: TrainerState,
  withBoth: boolean,
): TrainerState => ({
  ...state,
  withBoth,
  step: withBoth ? 0 : taughtBy(spec).step,
})

/** The same line with weights of a standard size, so two can be blended. */
const standard = (weights: Weights): Weights => {
  const size = Math.hypot(...weights.slice(1)) || 1
  return weights.map((weight) => weight / size)
}

/**
 * The lines to pass through on the way from one state to the next. Along one
 * training the line takes the steps in between, as it did when it learned them.
 */
export const swingPath = (
  spec: BoundaryTrainerSpec,
  from: TrainerState,
  to: TrainerState,
  drawn: Weights,
): Weights[] => {
  const { log, line } = trainFor(spec, to)
  const isSameTraining =
    from.withBoth === to.withBoth && from.changed.join() === to.changed.join()
  const low = Math.min(from.step, to.step) + 1
  const between = isSameTraining
    ? log.slice(low, Math.max(from.step, to.step, low))
    : []
  return [drawn, ...(from.step < to.step ? between : between.reverse()), line]
}

/** The line at a share, from 0 to 1, of a path. */
export const lineAlong = (path: readonly Weights[], share: number): Weights => {
  const place = share * (path.length - 1)
  const index = Math.min(Math.floor(place), path.length - 2)
  const from = standard(path[Math.max(index, 0)] ?? START)
  const to = standard(path[Math.max(index, 0) + 1] ?? from)
  return from.map(
    (weight, at) => weight + (place - index) * ((to[at] ?? weight) - weight),
  )
}
