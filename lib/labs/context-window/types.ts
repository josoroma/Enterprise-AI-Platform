import type { ContextWindowSpec } from '@/lib/labs/context-window/schema'

export type Turn = ContextWindowSpec['turns'][number]

/** A fact with the turn in which it is said, from 0. */
export type Fact = NonNullable<Turn['fact']> & { turn: number }

export type ControlId =
  'trim' | 'apart' | 'brief' | 'keep' | 'history' | 'compact'

/** What happens to the turns before the last ones. */
export type History = 'all' | 'summary' | 'sliding'

export type Choices = {
  trim: boolean
  apart: boolean
  brief: boolean
  keep: boolean
  compact: boolean
  history: History
}

export type Kind =
  'instructions' | 'tools' | 'messages' | 'result' | 'summary' | 'kept'

export type Block = {
  /** The same in every request, so a drawing can follow it. */
  id: string
  kind: Kind
  tokens: number
  /** The turn it comes from, from 0, when it comes from one. */
  turn: number | null
}

/**
 * `over`: it did not fit and was rejected. `auto`: Claude Code compacted on its
 * own to make it fit. `compact`: the reader asked for it.
 */
export type Event = 'over' | 'auto' | 'compact'

/** What Claude receives in one turn. */
export type Request = {
  blocks: Block[]
  total: number
  /** The turns before this one are no longer whole. */
  folded: number
  event: Event | null
  /** What it would have measured without compacting. */
  before: number
}

/**
 * What Claude can say about a fact. `unsent`: the request was rejected, so it
 * says nothing.
 */
export type Fate = 'pending' | 'exact' | 'vague' | 'lost' | 'unsent'

export type WindowState = {
  /** The turn on screen, from 0. */
  turn: number
  choices: Choices
  /** What the last change was made from, until the reader moves on. */
  changed: { control: ControlId; before: Choices } | null
  /** Stays met until the reader starts over. */
  isMet: boolean
  /** The reader has done something, so the drawing may move. */
  hasMoved: boolean
}

/** The sizes of the drawing at one width, in viewBox units. */
export type Frame = {
  width: number
  /** Where the bars start, and the line of what fits. */
  left: number
  line: number
  /** How far past the line a request can stick out. */
  over: { min: number; max: number }
  /** From the top to the first bar. */
  top: number
  bar: number
  /** From one row to the next. */
  pitch: number
  number: { x: number; radius: number }
  /** Where the titles start, when there is room for them. */
  titleX: number | null
  fontSize: number
  /** How wide a character is, at most, to know what fits. */
  letter: number
  pin: number
  /** The other window: the space above its name, and from its name to its bar. */
  apart: { gap: number; name: number }
}

export type Box = { x: number; width: number }

export type BlockPlace = Box & {
  id: string
  kind: Kind
  /** Where it was in the row above, for it to come from there. */
  from: Box
}

export type RowPlace = {
  id: string
  number: number
  title: string
  y: number
  /** The request has been sent. */
  isSent: boolean
  isCurrent: boolean
  blocks: BlockPlace[]
  /** What sticks out of the window. */
  over: Box | null
  /** What it would have taken without compacting, and why it does not. */
  ghost:
    | (Box & {
        text: string
        /** Inside it, or after it when it is too narrow. */
        textX: number
        isInside: boolean
        isCommand: boolean
      })
    | null
  /** What the tools brought, when its block has room to say it. */
  note: { x: number; text: string } | null
}

export type ThreadPlace = {
  id: string
  letter: string
  /** Where it is said. */
  pin: { x: number; y: number }
  exact: string
  /** The part where only a summary is left. */
  vague: string
  /** A block that holds several facts has no room for their dots. */
  end: { x: number; y: number; look: 'dot' | 'none' | 'lost' }
}

export type ApartPlace = {
  name: string
  /** What it returns, or why it is empty. */
  status: string
  textY: number
  y: number
  isUsed: boolean
  blocks: BlockPlace[]
  /** The way there and back, from the row that uses it, and its two ends. */
  path: string
  arrows: { x: number; y: number }[]
  /** The fact it has to know. */
  pin: { letter: string; x: number; isKnown: boolean } | null
}

export type WindowDrawing = {
  frame: Frame
  height: number
  limit: string
  rows: RowPlace[]
  threads: ThreadPlace[]
  apart: ApartPlace | null
}

export type KeyItem = {
  id: string
  kind: Kind
  name: string
  short: string
  tokens: string
  isEmpty: boolean
}

export type FactView = {
  id: string
  letter: string
  name: string
  fate: Fate
  isGood: boolean
  state: string
  text: string
}

export type SwitchId = Exclude<ControlId, 'history'>

export type SwitchView = { id: SwitchId; label: string; checked: boolean }
