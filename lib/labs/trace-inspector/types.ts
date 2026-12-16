import type { Transition } from 'motion/react'
import type { RefObject } from 'react'

import type { LabGoalProps, LabSpecOf } from '@/lib/labs/types'

export type Spec = LabSpecOf<'trace-inspector'>
export type Conversation = Spec['conversations'][number]

/** A step marked, or `null` for "everything went well", or a part to repair. */
export type Act = { on: string } & ({ step: number | null } | { part: string })

/** What the reader did, in order. Everything else comes from it. */
export type TraceState = {
  /** The id of the conversation on screen. */
  current: string
  acts: Act[]
  /** How many acts there were when this conversation was opened. */
  openedAt: number
}

/** What is asked now, if anything. */
export type Stage = 'step' | 'part' | 'solved'

/** How far the reader is in one conversation. */
export type Progress = {
  stage: Stage
  /** Steps marked so far, with `null` for "everything went well". */
  steps: (number | null)[]
  parts: string[]
}

/**
 * `after`: wrong because of an earlier step. `gone`: the same step once the
 * earlier one is repaired.
 */
export type Verdict = 'well' | 'failed' | 'after' | 'repaired' | 'gone'

/** A place along the track: a share of its length, then units of `--u`. */
export type Spot = { at: number; off: number }

/** Plain words, or the name of a tool, which is code. */
export type TextPiece = { text: string; isCode: boolean }

export type StepView = {
  index: number
  name: string
  shows: TextPiece[]
  verdict: Verdict | null
  /** Waiting for a mark. */
  canMark: boolean
  /** Already marked, so it keeps the focus it got. */
  isMarked: boolean
}

export type StopView = {
  spot: Spot
  /** The train went through it, or left the track there, or no longer does. */
  look: 'ahead' | 'passed' | 'failed' | 'mended'
  /** An arrow points back, to where the failure came from. */
  pointsBack: boolean
}

export type TrackView = {
  /** Changes when the train has to start again instead of going on. */
  run: string
  /** Where a train that runs again starts from. */
  from: Spot | null
  train: Spot
  isOff: boolean
  hasArrived: boolean
  stops: StopView[]
  /** The piece of track that breaks, and what has happened to it. */
  break: { spot: Spot; state: 'hidden' | 'broken' | 'mended' } | null
  picture: string
}

export type Timing = {
  /** The train along the track. */
  run: Transition
  /** The train off the track, or back on it. */
  tilt: Transition
  /** The marks of the month, one after another. */
  fill: { delay: number; duration: number }
}

export type Cell = {
  /** A share of the width, from 0 to 100. */
  x: number
  /** In pixels. */
  y: number
  isFilled: boolean
  /** Comes from the conversation on screen. */
  isOwn: boolean
  /** Its place among those, from 0 to 1, so they fill one after another. */
  turn: number
}

/** Says which marks come from the conversation on screen. */
export type BracketView = {
  /** Room before and after it, as shares of the width, from 0 to 100. */
  before: number
  after: number
  label: string
}

export type MonthView = {
  finish: string
  rest: string
  cells: Cell[]
  bracket: BracketView | null
  picture: string
}

export type PartView = {
  id: string
  label: string
  isRight: boolean
  isWrong: boolean
  canChoose: boolean
}

export type AnswersView = {
  /** The button "Everything went well". It leaves once a step has failed. */
  allWell: { isRight: boolean; isWrong: boolean } | null
  parts: PartView[] | null
}

/** Everything the lab shows. The hook decides and the components draw. */
export type TraceInspectorView = {
  casesRef: RefObject<HTMLDivElement | null>
  questionRef: RefObject<HTMLParagraphElement | null>
  monthRef: RefObject<HTMLDivElement | null>
  timing: Timing
  cases: {
    value: string
    cases: { id: string; text: string; isDone: boolean }[]
    onValueChange: (id: string) => void
  }
  steps: StepView[]
  track: TrackView
  answers: AnswersView
  month: MonthView
  next: { label: string; isRestart: boolean; onPress: () => void } | null
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
  onMark: (step: number | null) => void
  onRepair: (part: string) => void
}
