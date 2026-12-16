import type { STAIR_FRAMES, TILE_FRAMES } from '@/lib/labs/next-token/constants'
import type { NextTokenSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type Dials = {
  /** From 0 to 1, the range of the Converse API. */
  temperature: number
  /** The share of the odds that stays, from 0.1 to 1. */
  topP: number
  /** How many words stay. */
  topK: number
}

export type DialId = keyof Dials

export type NextTokenText = NextTokenSpec['texts'][number]

/** The answers on screen: the first `count` of a round of twenty. */
export type Asked = {
  round: number
  count: number
  /** The first one the last press added, so only the new ones fall. */
  from: number
}

export type NextTokenState = {
  textId: string
  /** Where the sliders are, in whole numbers: tenths, tenths and words. */
  places: Dials
  asked: Record<string, Asked>
  /** The last thing the reader did was ask, so there are balls to drop. */
  isFalling: boolean
  limit: number
  /** Where the limit was, so the tiles appear in order from there. */
  lastLimit: number
  /** The reader answered with the limit where it is, and it was not right. */
  isWrong: boolean
  /** The texts that met their aim. Once met, it stays met. */
  met: string[]
}

export type StairFrame = (typeof STAIR_FRAMES)[keyof typeof STAIR_FRAMES]

export type Step = {
  index: number
  x: number
  /** The top of the bar. */
  y: number
  width: number
  /** Where the bar would be if a dial had not removed its word. */
  ghost: { x: number; width: number } | null
}

export type Ball = { index: number; x: number; y: number }

export type Stairs = {
  frame: StairFrame
  height: number
  steps: Step[]
  balls: Ball[]
}

export type StepLabel = {
  word: string
  chance: string
  isRemoved: boolean
  /** Of all the answers, how many were this word. Null before the first. */
  count: string | null
}

export type StairsView = {
  /** Another text or another round starts from its own drawing. */
  textId: string
  round: number
  narrow: Stairs
  wide: Stairs
  labels: StepLabel[]
  whole: string
  description: string
  /** Balls from this one on fall in turn. Null while a dial moves. */
  fallFrom: number | null
  isStill: boolean
}

export type TileFrame = (typeof TILE_FRAMES)[keyof typeof TILE_FRAMES]

export type Place = { x: number; y: number }

export type Tile = Place & {
  index: number
  text: string
  width: number
  isWritten: boolean
}

export type Tiles = {
  frame: TileFrame
  height: number
  tiles: Tile[]
  /** Where the answer ended on its own. */
  end: Place | null
  /** Tokens the limit allowed and the answer did not need. */
  spares: Place[]
  /** The limit, after the last token it lets through. */
  barrier: Place
}

export type LimitedText = {
  id: string
  label: string
  prompt: string
  status: string
  isWhole: boolean
  narrow: Tiles
  wide: Tiles
  description: string
}

export type DialView = {
  id: DialId | 'limit'
  label: string
  display: string
  value: number
  min: number
  max: number
  onValueChange: (value: number) => void
}

export type AnswerView = {
  /** What the sentence is, when there are no texts to choose from. */
  label: string | null
  prompt: string
  /** Everything that could come next. */
  words: string[]
  answer: string | null
}

/** Everything the lab shows. The hook decides and the components draw. */
export type NextTokenView = {
  /** `repeat` and `odds`: asking again and again. */
  asking: {
    answer: AnswerView
    stairs: StairsView
    legend: string
    texts: { value: string; label: string }[]
    textId: string
    onTextChange: (id: string) => void
    onAsk: () => void
    onAskBatch: () => void
  } | null
  /** `length`: every answer against the same limit. */
  writing: {
    texts: LimitedText[]
    lastLimit: number
    isStill: boolean
  } | null
  dials: DialView[]
  goal: Omit<LabGoalProps, 'locale'> | null
  reading: string
}

export type NextTokenHandlers = {
  onTextChange: (id: string) => void
  onAsk: () => void
  onAskBatch: () => void
  onDialChange: (dial: DialId, place: number) => void
  onLimitChange: (limit: number) => void
  onGuess: () => void
}
