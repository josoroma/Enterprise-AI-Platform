import type { JOURNEY_STAGES } from '@/lib/labs/token-journey/constants'

export type JourneyStage = (typeof JOURNEY_STAGES)[number]

export type JourneyExample = {
  /** A token that opens a word carries the space before it. */
  tokens: readonly { text: string; id: number }[]
  next: string
}

export type Point = { x: number; y: number }

export type Size = { width: number; height: number }

export type Box = Point & Size

/** A line of text. `y` is the baseline. */
export type TextMark = Point & {
  text: string
  size: number
  anchor: 'start' | 'middle'
  font: 'sans' | 'mono'
}

/**
 * A token in its box. `from` is where it starts its move and `via` the corner
 * it turns on the way, both measured from where it ends.
 */
export type Tile = {
  box: Box
  mark: TextMark
  from: Point & { scale: number }
  via?: Point
}

/** Everything the drawing shows for one token, from its tile to the model. */
export type TokenTrack = {
  tile: Tile
  id: TextMark
  cells: { box: Box; mark: TextMark; tint: number }[]
  /** Three dots: a real vector has more numbers than fit here. */
  rest: Point[]
  links: Record<'ids' | 'vectors' | 'model', string>
}

/** `y` is the middle of the label. `wrap` gives each word its own line. */
export type LabelSpot = Point & { anchor: TextMark['anchor']; wrap?: boolean }

/** `slot` is the gap at the end where the predicted token goes. */
export type SentenceSpot = {
  start: Point
  size: number
  slot: { padding: number; height: number }
}

/**
 * Where things go. Tokens run side by side in lanes. `at`, `from` and `to` are
 * distances along the flow: x when it goes right, y when it goes down.
 */
export type JourneyLayout = Size & {
  flow: 'right' | 'down'
  textSize: number
  sentence: SentenceSpot
  /** The text again, one token longer, when there is no way back to the first. */
  longer?: SentenceSpot
  labels: Partial<Record<JourneyStage, LabelSpot>>
  lanes: { first: number; pitch: number }
  /** The arrow from the text to the tokens. */
  intake: { from: Point; to: Point }
  tiles: Size & { at: number }
  /** `reach` is how much room the number needs on each side. */
  ids: { at: number; reach: number }
  cells: Size & { from: number; pitch: number; count: number }
  model: { from: number; to: number; bar: number }
  next: Size & { at: number }
}

/** One drawing of the journey. Shapes are placed as the last frame shows them. */
export type JourneyView = Size & {
  labels: { stage: JourneyStage; lines: TextMark[] }[]
  sentence: TextMark
  longer?: TextMark
  tracks: TokenTrack[]
  model: { box: Box; layers: Box[] }
  arrows: string[]
  next: Tile
  /** The predicted token at the end of the text, and the gap it fills. */
  joined: Tile
  slot: Box
}
