import type { Transition } from 'motion/react'

import type { ChainBuilderSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type ChainConnector = ChainBuilderSpec['connectors'][number]

export type ChainForm = ChainBuilderSpec['forms'][number]

export type ChainOrder = ChainBuilderSpec['orders'][number]

export type ChainMark = ChainForm['mark']

export type ChainState = {
  /** The id of the job on screen. */
  order: string
  /** The connectors of each job, so going back to one finds it as it was. */
  chains: Readonly<Record<string, readonly string[]>>
  /** Ids of the jobs done at least once. */
  solved: readonly string[]
}

/**
 * `refused`: the connector takes other shapes. `unhelpful`: it takes this
 * shape, and `gives` is what it makes of it, which the job cannot use.
 */
export type ChainStop =
  | { at: number; reason: 'refused' }
  | { at: number; reason: 'unhelpful'; gives: ChainMark[] }

/** What happens to the piece along a chain. */
export type ChainRun = {
  /** The form it starts in and the one each connector gave. */
  forms: [string, ...string[]]
  stop: ChainStop | null
}

export type Point = { x: number; y: number }

/**
 * Sizes of the drawing, in viewBox units. The chain runs along `axis`, and
 * every other size is either along it or across it.
 */
export type ChainFrame = {
  axis: 'x' | 'y'
  width: number
  height: number
  /** Where the chain starts and ends along the axis. */
  start: number
  end: number
  piece: {
    /** Along, without the front edge, and how far that edge reaches. */
    body: number
    reach: number
    /** Across. */
    size: number
    /** Its place across the drawing. */
    lane: number
  }
  block: {
    length: number
    size: number
    lane: number
    /** The middle of its name. */
    name: Point & { anchor: ChainText['anchor'] }
  }
  /** The block that asks for the last form. Shorter, and without a name. */
  cap: { length: number; check: Point }
  /** Room for the cross, and between a block and the next empty place. */
  stopGap: number
  waitGap: number
  /**
   * Where the name of a form goes, and the caption above the first and the
   * last: along from its piece, and across from the edge of the drawing.
   */
  label: Point & { maxCharacters: number; maxLines: number }
  /** `drop` lowers the name under a caption, where they share a piece. */
  caption: Point & { drop: number }
  nameCharacters: number
  fontSize: number
  lineHeight: number
}

export type ChainText = Point & {
  lines: string[]
  anchor: 'start' | 'middle' | 'end'
}

/**
 * `current` is the form the piece has now, `other` what came out of a connector
 * that does not help, and `empty` a place to fill.
 */
export type ChainLook = 'current' | 'passed' | 'other' | 'empty'

export type DrawnPiece = Point & {
  mark: ChainMark
  look: Exclude<ChainLook, 'empty'>
  /** Where it came out from, behind its block. The first one was there. */
  from: Point | null
  /** How far it goes to try a block that does not take it, and back. */
  attempt: Point | null
  label: ChainText | null
}

export type DrawnLink = {
  key: string
  block: Point & {
    path: string
    name: ChainText
    isReached: boolean
    /** Where it comes in from. */
    from: Point
  }
  /** The shape the block waits for, seen from the block, when it is empty. */
  place: (Point & { mark: ChainMark }) | null
  result: DrawnPiece | null
}

/** One chain as a drawing, for one of the two frames. */
export type ChainDrawing = {
  frame: ChainFrame
  /** From one end to the other, seen where nothing covers it. */
  path: string
  start: DrawnPiece
  startCaption: ChainText
  links: DrawnLink[]
  /** Where the piece stopped. */
  cross: Point | null
  /** The last form, with the place the piece has to fill. */
  wanted: Point & {
    mark: ChainMark
    place: Point
    cap: Point & { path: string }
    label: ChainText
    caption: ChainText | null
  }
  /** How far the finished chain moves to close in the middle. */
  shift: Point
  isDone: boolean
}

export type ChainDrawingProps = {
  /** A new job starts from its own drawing, without motion. */
  order: string
  narrow: ChainDrawing
  wide: ChainDrawing
  description: string
  still: boolean
}

export type ChainTransitions = Record<
  'block' | 'result' | 'attempt' | 'cross' | 'close' | 'open' | 'done',
  Transition
>

/** Everything the lab shows. The hook decides and the components draw. */
export type ChainBuilderView = {
  drawing: ChainDrawingProps
  cases: {
    value: string
    cases: { id: string; text: string; isDone: boolean }[]
    onValueChange: (id: string) => void
  }
  links: {
    label: string
    options: { id: string; name: string }[]
    isFull: boolean
    isEmpty: boolean
    onAdd: (id: string) => void
    onRemove: () => void
    onClear: () => void
  }
  /** A line of the piece in the form it has now. */
  sample: { text: string; lang: string | undefined }
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
}
