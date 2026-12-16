import type { ClaimCheckerSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type Claim = ClaimCheckerSpec['claims'][number]

export type Passage = ClaimCheckerSpec['passages'][number]

export type Verdict = Claim['verdict']

export type Edit = 'keep' | 'remove' | 'correct'

/** What the reader says of a claim. It is whole when it names a note too. */
export type Answer = { verdict: Verdict | null; passage: string | null }

export type CheckerState = {
  /** Checking the claims, editing the answer, or trying an old source. */
  stage: 'check' | 'scores' | 'outdated'
  claim: string
  answers: Record<string, Answer>
  /** Wrong answers for each claim, which decide how much the reading helps. */
  tries: Record<string, number>
  edits: Record<string, Edit>
  /** In hundredths. */
  threshold: number
  /** Both scores got there once. */
  isMet: boolean
  /** The reader saw what an old source does. */
  hasSwitched: boolean
}

export type Step = {
  label: 'next' | 'openScores' | 'changeSource' | 'restoreSource' | 'restart'
  isMain: boolean
  to: CheckerState
}

/** The answer of the model and the notes, as they are in the current stage. */
export type Sheet = {
  claims: readonly Claim[]
  passages: readonly Passage[]
  edits: Record<string, Edit>
  /** The claim on screen. */
  current: Claim
  /** The note an old edition took the place of. */
  old: string | null
}

export type Scores = { grounding: number; relevance: number }

/** How a claim stands, for its number, its words and its thread. */
export type ClaimStatus =
  | 'unchecked'
  | 'supported'
  | 'contradicted'
  | 'not-found'
  | 'corrected'
  | 'removed'

export type Mark = {
  claim: string
  passage: string | null
  /**
   * `waiting` has half an answer. `snapped` went to a note that does not say
   * that, and did not hold.
   */
  kind: 'supported' | 'contradicted' | 'loose' | 'waiting' | 'snapped'
  isCurrent: boolean
}

export type Point = { x: number; y: number }

/** Where the page put the numbers of the claims and the letters of the notes. */
export type Places = {
  width: number
  height: number
  /** The right edge of each number. */
  claims: Record<string, Point>
  /** The left edge of each letter. */
  notes: Record<string, Point>
}

export type Thread = Pick<Mark, 'kind' | 'isCurrent'> & {
  key: string
  path: string
  /** The same thread from the note, for the piece that stays there. */
  back: string | null
  middle: Point
}

export type BarFrame = {
  width: number
  barHeight: number
  /** In rem, so the numbers grow with the text of the page. */
  fontSize: string
  /** From an edge of a claim to the middle of its number. */
  inset: number
}

export type Segment = {
  id: string
  number: number
  x: number
  width: number
  isCounted: boolean
}

export type BarDrawing = {
  frame: BarFrame
  height: number
  /** With the middle of the number, beside the lines. */
  segments: (Segment & { numberX: number })[]
  /** Where each line crosses the bar. */
  threshold: number
  goal: number
}

export type ScoreView = {
  id: keyof Scores
  label: string
  value: string
  status: string
  isPassing: boolean
  narrow: BarDrawing
  wide: BarDrawing
}

export type ClaimView = {
  id: string
  number: number
  text: string
  status: ClaimStatus
  /** The status in words. */
  state: string
}

/** The claim on screen and its neighbors, for a phone. */
export type StepperView = {
  count: string
  text: string
  /** The old source gives an answer with one claim. */
  isAlone: boolean
  /** The claims before and after it, where there are any. */
  back: string | null
  forward: string | null
}

export type NoteView = {
  id: string
  letter: string
  title: string
  text: string
  /** A word of warning the scores do not see. */
  tag: string | null
  look: 'plain' | 'open' | 'picked' | 'hinted' | 'supported' | 'contradicted'
  isPicked: boolean
  /** The claim on screen waits for an answer, so the note is a button. */
  isOpen: boolean
  /** The source changed once. Before that, no note comes in. */
  hasMoved: boolean
}

export type PromptView = {
  number: number
  status: ClaimStatus
  text: string
  /** The claim waits for an answer. */
  isOpen: boolean
  verdict: Verdict | null
  edit: {
    label: string
    value: Edit
    options: { value: Edit; label: string }[]
  } | null
  next: { label: string; isMain: boolean } | null
  /** The answers just left, and what follows takes the same room. */
  isSettled: boolean
}

export type ScoresView = {
  isSent: boolean
  status: string
  picture: string
  scores: ScoreView[]
  goal: string
  /** In hundredths, and as the reader sees it. */
  threshold: number
  display: string
}

export type ClaimCheckerView = {
  task: string
  request: string
  stepper: StepperView
  claims: ClaimView[]
  current: string
  prompt: PromptView
  scores: ScoresView | null
  notes: NoteView[]
  threads: Thread[]
  picture: string
  goal: Pick<LabGoalProps, 'reached' | 'text' | 'hint'>
  reading: string
  simulated: string
  canRestart: boolean
}
