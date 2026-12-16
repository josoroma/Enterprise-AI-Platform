import type { KINDS, MEASURES } from '@/lib/labs/overlap-score/constants'
import type { LabGoalProps } from '@/lib/labs/types'

export type Item = { id: string; text: string; isGood: boolean }

/** A word as it is written, and what is left of it when words are compared. */
export type Word = { text: string; word: string }

/** The places of the same word in the reference and in the summary. */
export type Link = { from: number; to: number }

export type Measure = (typeof MEASURES)[number]

/** The two ways ROUGE gets a summary wrong. */
export type Kind = (typeof KINDS)[number]

export type OverlapScoreState = {
  /** The summary on screen. */
  candidate: string
  showsJudge: boolean
  found: readonly Kind[]
  /** What the reader just said of the summary on screen. */
  answer: { kind: Kind; isRight: boolean } | null
}

/** How a summary looks. `open` is the one on screen and nothing else. */
export type Tone = 'plain' | 'open' | Kind

export type LadderFrame = {
  width: number
  /** Room for the edge of a tile on each side. */
  inset: number
  fontSize: number
  /** The width of one character. */
  column: number
  /** On each side of a word. */
  padding: number
  pitch: number
  tileHeight: number
  /** Of the first tile. */
  top: number
  headBaseline: number
  maxGutter: number
  minGutter: number
  sumRows: number
  sumWidth: number
}

export type Tile = {
  index: number
  text: string
  x: number
  y: number
  width: number
  /**
   * `shared` has a thread. `wrong` is what a summary that fools ROUGE changed,
   * once the reader finds it.
   */
  look: 'shared' | 'alone' | 'wrong'
}

export type Ladder = {
  frame: LadderFrame
  height: number
  /** Where each column starts or ends, next to the threads. */
  edges: { reference: number; summary: number }
  heads: { reference: string; summary: string }
  reference: Tile[]
  summary: Tile[]
  threads: { from: number; path: string; isDrawn: boolean }[]
  sum: { y: number; count: string; score: string }
}

export type BoardFrame = {
  width: number
  height: number
  /** Of each measure, from left to right. */
  centers: readonly [number, number, number, number]
  axisTop: number
  axisBottom: number
  radius: number
  headBaseline: number
  valueBaseline: number
  /** The line under the measures that go together. */
  bracket: number
  groupBaseline: number
  sourceBaseline: number
}

/** A hidden score comes in on its `turn`, the first one with 0. */
type Entrance = { isShown: boolean; turn: number }

export type Place = Entrance & { x: number; y: number }

/** A summary across all the measures. */
export type Track = {
  id: string
  number: number
  tone: Tone
  isOpen: boolean
  places: Place[]
  /** From each measure to the next. */
  paths: (Entrance & { d: string })[]
}

export type Board = {
  frame: BoardFrame
  /** Of the summary on screen. */
  tone: Tone
  columns: {
    id: Measure
    x: number
    head: string
    /** The score of the summary on screen. */
    value: string
    isShown: boolean
  }[]
  groups: {
    id: string
    from: number
    to: number
    label: string
    /** Whether its numbers are calculated or invented. */
    source: string
  }[]
  /** The one on screen is last, so it is drawn over the others. */
  tracks: Track[]
}

export type Option = { id: string; number: number; text: string }

export type Mark = {
  kind: Kind
  label: string
  status: 'open' | 'missed' | 'found'
}

/** Everything the lab shows. The hook decides and the components draw. */
export type OverlapScoreView = {
  reference: string
  options: Option[]
  current: Option
  ladder: Ladder
  ladderPicture: string
  boards: { narrow: Board; wide: Board }
  boardPicture: string
  ask: string
  marks: Mark[]
  goal: Pick<LabGoalProps, 'reached' | 'text'>
  reading: string
  isAtStart: boolean
}
