import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'

export type Group = ConfidenceReviewSpec['groups'][number]

/** A checked field: its place on the confidence scale, and how it was. */
export type Mark = { band: number; isRight: boolean }

/** Which fields a person checks: any 150, or 50 of each group. */
export type Sample = 'random' | 'each'
/** One threshold for everything, or one for each group. */
export type Reach = 'all' | 'own'

export type ReviewState = {
  sample: Sample
  reach: Reach
  /** The threshold for everything. */
  shared: number
  /** The threshold of each group, once the reader has separated them. */
  own: Record<string, number> | null
  /** The thresholds were used for a week, and what passed came to light. */
  isUsed: boolean
  /** The goal was reached, which stays so until the reader starts over. */
  isDone: boolean
}

/** `unknown` is too few checked to tell. */
export type Tone = 'good' | 'bad' | 'unknown'

export type GroupRun = {
  group: Group
  threshold: number
  checked: readonly Mark[]
  right: number
  /** They were checked only after a week, when it was too late. */
  isLate: boolean
  tone: Tone
  /** How many pass on their own in a week, and about how many are wrong. */
  passed: number
  wrong: number
  /** The share of those that pass that is wrong. */
  share: number
  reviewed: number
  hours: number
}

export type Run = {
  groups: readonly GroupRun[]
  /** The share that is right, over everything. */
  average: number
  hours: number
  isOver: boolean
  isMet: boolean
}

/** The drawing of one group. Units are pixels where each size takes over. */
export type Frame = {
  width: number
  /** The room at both ends, the same that the slider leaves. */
  margin: number
  /** The strip with the names of the two sides. */
  top: number
  /** The room over the line, for the right ones, and under it. */
  up: number
  down: number
  axis: number
  dot: { pitch: number; size: number; across: number }
  cross: { pitch: number; size: number; across: number }
  fontSize: number
}

/** The marks of one confidence, as two paths. */
export type BandPlot = {
  band: number
  right: string
  wrong: string
  isPassing: boolean
}

export type RowView = {
  id: string
  name: string
  threshold: number
  display: string
  tone: Tone
  verdict: string
  text: string
  checked: readonly Mark[]
  description: string
}

export type MeterView = {
  text: string
  /** The name of the mark where the hours run out. */
  budget: string
  /** From 0 to 1 along the bar, one for each group on each side of the mark. */
  parts: readonly { id: string; from: number; to: number; isOver: boolean }[]
  isOver: boolean
  /** The hours go on past the end of the bar. */
  isCut: boolean
  each: readonly { id: string; name: string; hours: string }[]
}
