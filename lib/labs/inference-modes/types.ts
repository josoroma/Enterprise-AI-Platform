import type { MODES } from '@/lib/labs/inference-modes/constants'
import type { InferenceModesSpec } from '@/lib/labs/schema'

export type Mode = (typeof MODES)[number]

/** The most each mode accepts. Batch has no limit here, so one may be missing. */
export type Limits = Partial<
  Record<Mode, InferenceModesSpec['limits']['serverless']>
>

export type Job = InferenceModesSpec['jobs'][number]

/** A stretch of the day, in seconds after midnight. */
export type Span = { from: number; to: number }

export type Run = {
  mode: Mode
  verdict: 'works' | 'too-big' | 'too-late'
  /** The longest wait of the day, in seconds. */
  wait: number
  /** The request that waited it, or the first one when several did. */
  slowest: { arrives: number; parts: WaitPart[] }
  /** When a machine is on, as pairs of seconds after midnight. */
  on: Span[]
  /** When it is answering. The rest of the time it is on, someone pays for nothing. */
  work: Span[]
  /** When it is on but still getting ready. */
  starts: Span[]
  /** Seconds paid for: those the machine is on, times its price. */
  cost: number
}

/** What happens while a request waits: others arrive, a machine starts, it works. */
export type WaitPart = { kind: 'rest' | 'start' | 'work'; seconds: number }

export type DayState = {
  jobId: string
  /** The ways tried for each job. The last one is on screen. */
  tried: Record<string, readonly Mode[]>
  /** The reader has just chosen a way, so the day runs from its start. */
  isSweeping: boolean
}

export type Bar = { x: number; width: number }

/** One way to answer, on its own copy of the day. */
export type DayRow = {
  mode: Mode
  label: string
  /** When the machine is on. Empty until the reader tries this way. */
  bars: Bar[]
  /** When it works, inside those bars. */
  work: Bar[]
  /** Where each request was turned away. */
  refused: number[]
  isTried: boolean
  isSelected: boolean
  /** In machine minutes. A way that refuses the requests has none. */
  cost: string | null
  verdict: { text: string; isGood: boolean } | null
}

/** What the closer look compares: a wait, a size or a working time. */
export type Closer = {
  title: string
  /** What was measured, in words. Nothing until a way is chosen. */
  value: string | null
  isOver: boolean
  limit: string
  /** From 0 to 1, along the bar. */
  limitAt: number
  parts: {
    kind: WaitPart['kind']
    from: number
    to: number
    /** Its name and length. A size has none: its value already says it. */
    text: string | null
  }[]
  /** When the request arrived, as a share of the day. */
  arrivesAt: number | null
  /** What the whole drawing shows now, for who cannot see it. */
  description: string
}

export type DayView = {
  cases: { id: string; text: string; isDone: boolean }[]
  requests: { label: string; description: string; marks: RequestMark[] }
  rows: DayRow[]
  selected: Mode | null
  closer: Closer
  reading: string
  goal: { reached: boolean; text: string }
}

/** The requests of a quarter of an hour. More of them make a taller mark. */
export type RequestMark = { x: number; height: number }
