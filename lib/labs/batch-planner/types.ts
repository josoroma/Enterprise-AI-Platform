import type { BatchPlannerSpec } from '@/lib/labs/batch-planner/schema'

export type PlannerCase = BatchPlannerSpec['cases'][number]

/** With others when a batch leaves, or alone as soon as it arrives. */
export type Way = 'batch' | 'direct'

export type Plan = { way: Way; interval: number }

export type PlannerState = {
  caseId: string
  /** What the reader chose for each case. A case without one has the start. */
  plans: Readonly<Record<string, Plan>>
  solved: readonly string[]
}

/** The hours in the life of one request, on the clock of the drawing. */
export type Trip = {
  arrives: number
  leaves: number
  /** The latest it can come back. */
  returns: number
  due: number
}

/** On time and the best way, on time at a cost, or late. */
export type Tone = 'good' | 'half' | 'bad'

export type Outcome = {
  tone: Tone
  /** The longest a request can take, in hours. */
  worst: number
  /** The longest interval that meets the deadline, or null when none does. */
  longest: number | null
}

/** A stretch of a trip with one look: waiting or in the batch, late or not. */
export type Stretch = {
  id: string
  kind: 'wait' | 'batch'
  isLate: boolean
  from: number
  to: number
}

/** Where things go in the drawing at one width. */
export type Frame = {
  width: number
  height: number
  /** Where hour 0 is, and how wide an hour is. */
  left: number
  hour: number
  axisY: number
  worst: {
    titleY: number
    flagY: number
    barY: number
    bar: number
    sumY: number
  }
  rest: { titleY: number; barY: number; bar: number; gap: number }
  wait: number
}

export type TimelineView = {
  description: string
  departures: readonly number[]
  trips: readonly Trip[]
  title: string
  rest: string
  due: string
  sum: { parts: string; total: string; isLate: boolean }
}

export type VerdictView = { tone: Tone; headline: string; text: string }

export type PriceView = {
  label: string
  rows: readonly { id: Way; name: string; share: number; isCurrent: boolean }[]
}
