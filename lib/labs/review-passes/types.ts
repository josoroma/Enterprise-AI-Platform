import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'

export type Way = ReviewPassesSpec['ways'][number]
export type Problem = ReviewPassesSpec['problems'][number]

/** `thinking` is the session that wrote the code, told to think longer. */
export type Reviewer = 'author' | 'thinking' | 'new'

/** How closely a file was read. */
export type Attention = 'close' | 'partial' | 'skimmed'

/** Why a problem was found, or was not. */
export type Reason =
  /** Its file was read closely. */
  | 'read'
  /** Both of its files were, and got the same answer. */
  | 'agrees'
  /** Whoever read it did not share the idea behind it. */
  | 'questioned'
  /** The pass across files found it. */
  | 'compared'
  | 'skimmed'
  /** Nobody looked at its two files together. */
  | 'apart'
  /** Marked in one file and approved in the other. */
  | 'split'
  /** Read closely, and taken for granted. */
  | 'assumed'

export type Choice = { way: Way; reviewer: Reviewer }

export type Outcome = {
  problem: Problem
  isFound: boolean
  reason: Reason
  /** The file that explains the reason. */
  file: string
}

export type Review = {
  attention: readonly Attention[]
  passes: number
  outcomes: readonly Outcome[]
  found: number
  isComplete: boolean
}

export type ReviewState = Choice & {
  /** How many reviews the reader has started. Each one draws itself again. */
  runs: number
  /** It stays so until the reader starts over. */
  isMet: boolean
}

export type Span = { top: number; height: number }

/** Seconds from the start of the review, or `null` in a still drawing. */
export type Moment = number | null

export type PassView = Span & {
  number: number
  side: 'left' | 'right'
  at: Moment
  /** How long it takes to read what it covers. */
  takes: number
}

export type FileView = {
  name: string
  y: number
  attention: Attention
  at: Moment
}

export type BadgeView = {
  key: string
  number: number
  isFound: boolean
  x: number
  y: number
  at: Moment
}

export type LinkView = {
  key: string
  d: string
  isFound: boolean
  /** Where the sign that the review contradicts itself goes. */
  clash: { x: number; y: number } | null
  at: Moment
}

export type DrawingView = {
  /** It changes with every review, so the drawing starts again. */
  run: number
  height: number
  description: string
  passes: readonly PassView[]
  files: readonly FileView[]
  links: readonly LinkView[]
  badges: readonly BadgeView[]
  /** Where the reviewer takes its own idea for granted. */
  blind: { x: number; y: number; at: Moment } | null
}

export type ResultView = {
  id: string
  number: number
  text: string
  isFound: boolean
  why: string
}

export type ResultsView = {
  isComplete: boolean
  headline: string
  passes: string
  results: readonly ResultView[]
}

export type SessionView = { name: string; knows: string; isBiased: boolean }
