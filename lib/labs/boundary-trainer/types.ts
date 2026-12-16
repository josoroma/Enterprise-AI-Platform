import type { Point, Weights } from '@/lib/labs/learning'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'

export type Axis = Axes['x']

export type Axes = BoundaryTrainerSpec['axes']

export type Example = BoundaryTrainerSpec['examples'][number]

/** Everything the reader decided. The line and its counts come from it. */
export type TrainerState = {
  step: number
  /** The new cases are on the drawing. */
  isTesting: boolean
  /** The examples whose label the reader changed, by their position. */
  changed: readonly number[]
  /** The group that was missing is in the training. */
  withBoth: boolean
  /** Right on everything it has to be right on. Once met, it stays met. */
  hasLearned: boolean
  /** The line learned a wrong label. Once met, it stays met. */
  hasMislearned: boolean
}

/** What the state means for the line, worked out once for each change. */
export type Training = {
  /** The line before training and after each step. */
  log: readonly Weights[]
  /** Where the line is now. */
  line: Weights
  /** From this step on, no example changes side. */
  restsAt: number
  /** How many of the changed labels the line agrees with. */
  mislearned: number
}

export type MarkKind = 'example' | 'missing' | 'fresh'

/** An example or a new case, in its place. */
export type Mark = Point & {
  id: string
  kind: MarkKind
  index: number
  yes: boolean
  isWrong: boolean
  /** Its label says the other class. */
  isRelabeled: boolean
  /**
   * Where its thread meets the line, while its label and the line disagree.
   * Only what is in the training has one, because nothing else moves the line.
   */
  thread: Point | null
}

export type Box = Point & { width: number; height: number }

/** Sizes of the drawing, in viewBox units. */
export type Layout = {
  width: number
  height: number
  /** The area where the examples are. */
  box: Box
  radius: number
  /** How far around an example a tap counts, so that it is 44px wide. */
  reach: number
  /** From the bottom of the box to the numbers and the name of its axis. */
  tickOffset: number
  nameOffset: number
  /** From a corner of the box to the name of the class that has it. */
  labelInset: number
}

export type Corner = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'

/** The name of a class, in a corner of its side of the line. */
export type ClassLabel = Point & { yes: boolean; corner: Corner }

/**
 * The name of the missing group, over the plot so that the line never crosses
 * it, and the mark that ties it to one of its examples.
 */
export type GroupName = Point & {
  text: string
  tie: { x: number; from: number; to: number }
}

export type Tick = Point & { text: string }

export type Plot = {
  layout: Layout
  /** The two sides of the line, as paths. Empty when a side has no room. */
  yesSide: string
  noSide: string
  line: string
  /** Where the line was in the steps before, the latest first. */
  trail: string[]
  labels: ClassLabel[]
  marks: Mark[]
  groupName: GroupName | null
  ticks: { x: Tick[]; y: Tick[] }
}

/** How many of a group are right. `right` is null until the reader tries it. */
export type Score = {
  kind: MarkKind
  name: string
  right: number | null
  total: number
}

/** One bar of "Right at each step". */
export type Bar = {
  step: number
  x: number
  y: number
  height: number
  when: 'before' | 'now' | 'ahead'
}

export type History = { bars: Bar[]; total: number; description: string }
