import type { ValueCalculatorSpec } from '@/lib/labs/schema'
import type { FRAMES } from '@/lib/labs/value-calculator/constants'
import type { LabGoalProps } from '@/lib/labs/types'

export type Option = ValueCalculatorSpec['options'][number]

/** The sliders, in whole numbers. `solved` and `attemptCents` are the goal's. */
export type Levels = {
  solved: number
  attemptCents: number
  personCents: number
  cases: number
}

export type MonthState = Levels & {
  /** The slider moved last, which is the one the reading explains. */
  moved: keyof Levels | null
  /** The reader answered with the share where it is, and it was not right. */
  isWrong: boolean
  /** The right answer the reader gave. It stays when the sliders move. */
  answered: number | null
}

export type PartId = 'people' | 'fixed' | 'attempts'

/** One option with the sliders where they are, in whole dollars. */
export type Month = Record<PartId, number> & {
  option: Option
  total: number
  /** The average, in dollars and cents. */
  perCase: number
  /** Cases a person finishes. */
  left: number
}

export type Frame = (typeof FRAMES)[keyof typeof FRAMES]

export type Box = { x: number; y: number; width: number; height: number }

export type Label = { x: number; y: number; text: string }

export type Building = {
  id: string
  /** As wide as the cases each part is paid for, as tall as its price. */
  parts: Record<PartId, Box>
  /** What a person would have cost for the cases already solved. */
  saved: Box
  /** The average cost of a case, outside the part of the person and over it. */
  average: { y: number; outside: string; inside: string }
  /** How many cases are left, over their part. */
  left: Label | null
  /** The share solved, at the top of the space it leaves. Each needs room. */
  share: { label: Label | null; check: string | null }
}

export type Plot = {
  frame: Frame
  height: number
  ground: number
  /** The lines of the axis, with their price. */
  rungs: { price: number; y: number; label: string }[]
  buildings: Building[]
}

export type Row = {
  id: PartId | 'total' | 'average'
  name: string
  values: string[]
}

export type PaybackRow = {
  id: string
  name: string
  setup: string
  time: string
  /** The month of the flag, or null when it is off the strip or never comes. */
  flag: number | null
}

/** The months of the strip, and where its flag stands. */
export type Strip = {
  /** From 0 to 1 along the strip, or null with no flag. */
  flag: number | null
  /** Whether each month is dark, which it is until the setup is paid for. */
  months: boolean[]
}

export type BoardView = {
  howToRead: string
  picture: string
  narrow: Plot
  wide: Plot
  names: { id: string; name: string }[]
  /** Which column has the cheapest option. */
  best: number
  rows: Row[]
}

export type PaybackView = {
  help: string
  rows: PaybackRow[]
  /** How far the strips reach. */
  end: string
}

export type SliderView = {
  id: keyof Levels
  label: string
  display: string
  value: number
  min: number
  max: number
  step: number
}

/** Everything the lab shows for a state, in one language. */
export type ValueCalculatorView = {
  board: BoardView
  /** The goal's slider first, then the others. */
  sliders: SliderView[]
  goal: Omit<LabGoalProps, 'locale' | 'onGuess'>
  payback: PaybackView | null
  isAtStart: boolean
  reading: string
}
