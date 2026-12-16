import type { LabGoalProps } from '@/lib/labs/types'
import type { DecisionExplainerSpec } from '@/lib/labs/schema'

export type Input = DecisionExplainerSpec['inputs'][number]

/** What the reader changed, by the id of the input. */
export type Values = Record<string, number | boolean>

export type Reasons = 'none' | 'exact' | 'approximate'

export type ExplainerState = {
  values: Values
  reasons: Reasons
  /** Changes made while the reasons were closed. */
  tries: number
  /** The fact changed last. */
  moved: string | null
  /** Answers the box has given, so each one comes out of it again. */
  answers: number
  /** Once met, the challenge stays met. */
  isMet: boolean
}

export type FrameSize = 'small' | 'narrow' | 'wide'

/** Sizes of the drawing, in viewBox units. */
export type Frame = {
  width: number
  /** Where the names of the facts end. */
  names: number
  /** How many characters of a name fit in a line. */
  characters: number
  /** A fact that changed also says what it was: "2 → 4". */
  showsBefore: boolean
  /** Where the box starts. It ends with the drawing. */
  box: number
  row: number
  bar: number
  /**
   * The column for the points of a guess, at the end of the box. Without one,
   * they go under each bar.
   */
  guessRoom: number
  fontSize: number
}

/** `width` is close to what the text takes. `x` is its start, or its end. */
export type Label = {
  x: number
  width: number
  text: string
  isBefore: boolean
}

/** A text centered on `x`. */
export type Caption = { x: number; text: string }

export type NameLine = { text: string; value: string | null }

/** A fact outside the box, on its way in. */
export type FactRow = {
  id: string
  /** The middle of its row. */
  y: number
  lines: NameLine[]
  isChanged: boolean
}

/** A bar that starts where the one before it ended. */
export type Step = {
  id: string
  y: number
  x: number
  width: number
  /** Right when it adds, left when it takes away. */
  side: 1 | -1
  /** How far it would go with a yes, when the answer is a no. */
  missing: number
  /** Where it ends and the next one starts. */
  end: number
  label: Label
}

/** What a closed model seems to give to a fact. */
export type Guess = {
  id: string
  /** The middle of the bar, and of its points. */
  y: number
  side: 1 | -1
  /** From the axis to where it is sure, and from there to where it fades. */
  sure: number
  soft: number
  /** What a yes would bring, when the answer is a no. */
  isMissing: boolean
  label: Label & { y: number }
}

export type Staircase = {
  steps: Step[]
  zero: number
  threshold: { x: number; label: Caption }
  total: {
    y: number
    x: number
    width: number
    label: Caption
    /** The score is inside its bar. */
    isInside: boolean
    /** From the score to what is enough, while it does not get there. */
    short: { from: number; to: number; label: Caption } | null
  }
}

export type Scan = { axis: number; guesses: Guess[] }

export type Drawing = {
  frame: Frame
  height: number
  box: { x: number; y: number; width: number; height: number }
  rows: FactRow[]
  /** The middle of the row with the total. */
  foot: number
  staircase: Staircase | null
  scan: Scan | null
  /** The paper with the answer, which hangs from the box. */
  slip: { x: number; y: number; width: number; path: string; text: string }
}

export type DrawingView = {
  drawings: Record<FrameSize, Drawing>
  description: string
  reasons: Reasons
  isYes: boolean
  answers: number
}

type FactView = {
  id: string
  label: string
  /** Only with the reasons open, because it tells which fact is wrong. */
  note: string | null
}

export type ControlView = FactView &
  (
    | {
        kind: 'number'
        value: number
        min: number
        max: number
        display: string
      }
    | { kind: 'yes-no'; isOn: boolean }
  )

export type FixedView = FactView & { value: string }

/** Everything the lab shows for a state, in one language. */
export type ExplainerView = {
  drawing: DrawingView
  reasons: { value: Reasons; options: { value: Reasons; label: string }[] }
  controls: ControlView[]
  fixed: FixedView[]
  isAtStart: boolean
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
}
