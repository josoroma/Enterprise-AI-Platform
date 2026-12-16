import type { DatasetCuratorSpec } from '@/lib/labs/schema'

export type Example = DatasetCuratorSpec['examples'][number]

export type Action = 'keep' | 'fix' | 'remove'

/** What was decided for each example. One with nothing yet is kept. */
export type Actions = Record<string, Action>

export type CuratorState = {
  actions: Actions
  /** The example open above the drawing. */
  open: string
  /** The decisions the model was last trained with, and the ones before. */
  trained: Actions
  before: Actions
  /** How many times the reader trained it. */
  runs: number
  /** What the reading is about: the last thing the reader did. */
  seen: 'start' | 'example' | 'training'
  /** Once met, it stays met until "Start over". */
  isMet: boolean
}

/** In a column, the same shape teaches the same answer. */
export type Shape = 'circle' | 'square' | 'diamond'

/** How an example stands. A problem has a mark only after the decision. */
export type Status = 'new' | 'kept' | 'flagged' | 'fixed' | 'removed'

/** What the model says in a test. It guesses with no example or with a tie. */
export type Verdict = 'right' | 'wrong' | 'guess'

/** The examples of a topic that teach one thing. */
export type Pile = { shape: Shape; ids: string[] }

export type Column = {
  id: string
  label: string
  /** Every example of the topic, removed or not, as the reader has them. */
  piles: Pile[]
  /** The most examples one shape can have here, whatever the reader does. */
  tallest: number
  /** How many shapes the topic can show. */
  shapes: number
}

export type TileView = {
  id: string
  number: number
  shape: Shape
  status: Status
  isOpen: boolean
  name: string
}

/** What the model learned about a topic, in the order of the piles. */
export type Lesson = {
  id: string
  votes: { shape: Shape; count: number }[]
  /** Two answers with the same votes: there is none to follow. */
  isTie: boolean
}

export type Answer = {
  verdict: Verdict
  /** Left out when the model guesses. */
  shape: Shape | null
  text: string
}

export type TestView = {
  id: string
  topic: string
  topicLabel: string
  question: string
  now: Answer
  /** What it said before the last training, when that was something else. */
  was: Answer | null
}

export type ExampleView = {
  id: string
  number: number
  shape: Shape
  status: Status
  /** "Example 4 of 10". */
  place: string
  topic: string
  question: string
  answer: string
  action: Action | ''
  options: { value: Action; label: string }[]
  /** Why it is a good or a bad example, once the reader has decided. */
  why: string | null
}

/** The longest texts an example can show, which decide how tall its box is. */
export type ExampleSize = {
  id: string
  place: string
  topic: string
  question: string
  answer: string
  why: string
}

/** The sizes of one of the two drawings, in units of its `viewBox`. */
export type Frame = {
  size: 'narrow' | 'wide'
  width: number
  /** The side of the square that takes the press. */
  hit: number
  gap: number
  radius: number
  numberSize: number
  /** `apart` is the least room between two names. */
  label: {
    size: number
    leading: number
    lines: number
    gap: number
    apart: number
  }
  lane: { gap: number; pad: number; corner: number }
  /** `clash` is the room two answers leave for the arrows between them. */
  strip: { height: number; radius: number; step: number; clash: number }
  bubble: { width: number; height: number; tail: number; inset: number }
}

export type Lane = {
  id: string
  x: number
  width: number
  label: { text: string; y: number }[]
}

export type Place = { x: number; y: number }

export type Piles = {
  frame: Frame
  height: number
  top: number
  lanes: Lane[]
  places: Record<string, Place>
}

export type StripMark = Place & { key: string; shape: Shape; scale: number }

export type Strip = {
  frame: Frame
  marks: StripMark[]
  /** The middle of each pair of arrows that push against each other. */
  clashes: (Place & { scale: number })[]
}
