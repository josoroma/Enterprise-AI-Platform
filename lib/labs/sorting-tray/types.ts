import type { KeyboardEvent, MouseEvent } from 'react'

import type { SortingTraySpec } from '@/lib/labs/schema'

export type Layout = SortingTraySpec['layout']
export type Card = SortingTraySpec['cards'][number]

/** Somewhere a card can go: a group, or the outside of the rings. */
export type Place = Pick<
  SortingTraySpec['groups'][number],
  'id' | 'label' | 'hint'
>

/** `deeper`: the card is in that ring, and a smaller one fits it better. */
export type Verdict = 'right' | 'wrong' | 'deeper'

/** What the reader did last, which is what the lab explains. */
export type LastAction =
  | { kind: 'start' }
  | { kind: 'move'; card: string; place: string; verdict: Verdict }
  | { kind: 'open'; card: string }
  | { kind: 'later' }

export type TrayState = {
  /** The cards left, by id. The first one is in the reader's hand. */
  waiting: string[]
  /** In the order they were placed, which is how they line up. */
  placed: string[]
  last: LastAction
  /** Counts the cards tried, so the same miss moves again. */
  moves: number
}

/** The explanation of what is on screen, in the order it is read. */
export type TrayReading = {
  mark: Verdict | null
  /** The card and its place, when it has one. */
  lead: string | null
  body: string
  /** What the card has on its back and the rings around it. */
  more: string | null
}

export type Point = { x: number; y: number }
export type Box = Point & { width: number; height: number }

type TextSize = { size: number; leading: number }

/** Sizes of one of the two drawings, in viewBox units. */
export type Frame = {
  size: 'narrow' | 'wide'
  width: number
  /** The edge of the tray around its compartments. */
  rim: number
  gap: number
  pad: number
  /** How far each ring is from the one around it. */
  ringStep: number
  /** How far a stage points into the next one. */
  point: number
  label: TextSize
  hint: TextSize
  /** `margin` is the strip with the number, on the left. */
  card: TextSize & { height: number; margin: number }
}

/** `x` and `y` are the start of its baseline. */
export type TextLine = Point & { text: string }

/** `right` and `open` also light the rings around the card. */
export type ZoneTone = 'idle' | 'wrong' | 'deeper' | 'right' | 'open' | 'over'

export type Zone = Box & {
  id: string
  /** The shape, and a smaller one that shows the focus, from its own corner. */
  path: string
  focusPath: string
  label: TextLine[]
  hint: TextLine[]
  /** Where the check or the cross goes. */
  mark: Point
  /** The middle of its own space, which no ring inside it covers. */
  middle: Point
}

/** What a card shows in the drawing: the start of its text, then its back. */
export type CardFace = {
  id: string
  number: number
  front: string[]
  back: string[] | null
  /** Its back is the less common of the two there are. */
  isRare: boolean
}

export type TrayCard = CardFace & Point & { place: string }

export type Tray = {
  frame: Frame
  layout: Layout
  height: number
  cardWidth: number
  zones: Zone[]
  cards: TrayCard[]
  inHand: CardFace | null
}

/** What a place is called and how it looks now. */
export type ZoneView = { name: string; tone: ZoneTone }
export type CardView = { name: string; tone: 'idle' | 'right' | 'open' }

/** The card in the reader's hand. */
export type HandView = {
  number: number
  count: string
  text: string
  isLast: boolean
}

/** A card the reader is dragging, in the window, and the place under it. */
export type Drag = Point & { over: string | null }

/** What makes a shape of the drawing work as a button. */
export type PressHandlers = {
  onClick: (event: MouseEvent<SVGElement>) => void
  onKeyDown: (event: KeyboardEvent<SVGElement>) => void
}

export type TrayDrawingProps = {
  description: string
  zones: Record<string, ZoneView>
  cards: Record<string, CardView>
  /** Where the card left the hand, in widths of the drawing. */
  origin: Point | null
  /** The last card that did not belong, until the next action. */
  miss: { move: number; place: string } | null
  still: boolean
  /** No card is left, so the places have nothing to take. */
  isSorted: boolean
  pressZone: (place: string) => PressHandlers
  pressCard: (card: string) => PressHandlers
}
