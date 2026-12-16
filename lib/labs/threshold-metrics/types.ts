import type { ThresholdMetricsSpec } from '@/lib/labs/schema'
import type { FRAMES } from '@/lib/labs/threshold-metrics/constants'

export type Cases = Pick<ThresholdMetricsSpec, 'hits' | 'others'>

export type Costs = ThresholdMetricsSpec['costs']

/** The four ways a case can turn out, two on each side of the line. */
export type BoxId = 'missed' | 'found' | 'calm' | 'falseAlarms'

export type Counts = Record<BoxId, number>

export type SeasonState = {
  tenths: number
  /** Where the line was before its last move, to show what that move changed. */
  from: number | null
  isPaper: boolean
  /** The reader answered with the line where it is, and it was not the answer. */
  isWrong: boolean
  isSolved: boolean
}

export type Frame = (typeof FRAMES)[keyof typeof FRAMES]

export type Point = { x: number; y: number }

/** The marks of one kind in one tenth of the scores, as a single path. */
export type MarkGroup = { isHit: boolean; tenth: number; path: string }

/** What does not move with the line. Heights go from top to bottom. */
export type Plan = {
  frame: Frame
  height: number
  /** Top of the two boxes with the cases that matter. */
  top: number
  /** Where those boxes stop being labels and hold marks. */
  upperStep: number
  upperEnd: number
  axis: number
  /** The line of the axis and its eleven ticks, as a single path. */
  ruler: string
  /** Where the 0 before the axis ends, and where the 1 after it starts. */
  ends: { zero: number; one: number }
  lowerStart: number
  /** Where the boxes below go back to being labels. */
  lowerStep: number
  bottom: number
  marks: MarkGroup[]
  /** The top left corner of each box's name. */
  labels: Record<BoxId, Point>
  /** What the cases of each row are, in lines. */
  words: { hit: string[]; other: string[] }
}

/** What moves with the line. */
export type LineDrawing = {
  x: number
  /** Where the line starts and ends, next to the words of each side. */
  signpost: number
  handle: number
  path: string
  boxes: Record<BoxId, string>
}

export type BoxView = {
  id: BoxId
  isRight: boolean
  isHit: boolean
  isAlert: boolean
  count: string
  /** What the last move changed, or what the paper has there. */
  note: string | null
  name: string
}

export type CostPart = { id: 'alerts' | 'missed'; name: string; sum: string }

export type CostView = {
  total: string
  /** Shares of the longest bar, from 0 to 1. */
  alerts: number
  perMiss: number
  missed: number
  parts: CostPart[]
  paper: { sum: string; missed: number } | null
}

export type MetricId = 'accuracy' | 'precision' | 'recall' | 'f1'

export type MetricView = {
  id: MetricId
  value: string
  detail: string
  paper: string | null
}

/** Everything the lab shows for a state, in one language. */
export type SeasonView = {
  threshold: string
  boxes: BoxView[]
  picture: string
  cost: CostView
  metrics: MetricView[]
  reading: string
  goal: string
}
