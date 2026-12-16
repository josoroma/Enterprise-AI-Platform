import type { RetryLoopSpec } from '@/lib/labs/retry-loop/schema'

export type RetryCase = RetryLoopSpec['cases'][number]

/** What the reader can do with a failed extraction. */
export type Choice = 'same' | 'again' | 'exact' | 'person'

export type RetryState = {
  caseId: string
  /** What the reader did in each case, in order. */
  sent: Record<string, readonly Choice[]>
}

/** `false` passes the check and is wrong, which nobody notices. */
export type Tone = 'start' | 'good' | 'bad' | 'false'

export type Mark = 'good' | 'bad'

/** One of the three things a request can take. */
export type PieceView = {
  id: 'document' | 'result' | 'error'
  /** In two lines on a phone, and in one where there is room. */
  lines: readonly string[]
  isSent: boolean
}

export type LineView = { id: string; label: string; value: string }

export type FieldView = {
  id: string
  name: string
  value: string
  /** The line of the document it comes from, counted from the top. */
  from: number | null
  /** The check or the document says it is right or wrong. */
  mark: Mark | null
}

/** A request, by what it costs and whether it solved its case. */
export type BlockView = { tokens: number; isUseful: boolean }

export type DrawingView = {
  description: string
  /** Changes with each action, so that what is new comes in. */
  turn: string
  request: string
  cost: string
  pieces: readonly PieceView[]
  /** The exact error goes back with the request. */
  isErrorSent: boolean
  document: string
  lines: readonly LineView[]
  /** The document nobody sent, under the one that was. */
  elsewhere: { name: string; note: string } | null
  /** Two lines that cannot both be true, once the reader has tried. */
  isSplit: boolean
  attempt: string
  /** How many attempts are under this one. */
  under: number
  fields: readonly FieldView[]
  check: {
    by: 'check' | 'person'
    isPassed: boolean
    text: string
    /** The field a person gets with the case. */
    code: string | null
  }
  blocks: readonly BlockView[]
  retries: string
  total: string
}

export type ChoiceView = {
  id: Choice
  label: string
  /** How it went, if the reader tried it in this case. */
  mark: Mark | null
  said: string | null
}

export type VerdictView = {
  tone: Tone
  verdict: string
  why: string
}

/** The sizes of one drawing, in viewBox units. */
export type Frame = {
  width: number
  /** Where the papers end. The way back of the error is to the right. */
  inner: number
  wire: number
  piece: { y: number; width: number; height: number; isOneLine: boolean }
  model: { y: number; width: number; height: number }
  paper: { y: number; width: number; head: number; row: number; pad: number }
  check: { y: number; height: number; wrap: number }
  track: { y: number; height: number }
  height: number
  title: number
  label: number
  value: number
}
