import type { Transition } from 'motion/react'

import type { Locale } from '@/lib/i18n/types'
import type { LabGoalProps } from '@/lib/labs/types'

/** Two neighbouring tokens that become one. */
export type Merge = { left: string; right: string }

export type Token = {
  text: string
  /** Index of its first character, and how many it covers. */
  start: number
  size: number
  /** Characters before the join, when the latest merge made this token. */
  seam: number | null
}

export type CountedWord = { tokens: Token[]; count: number }

export type CountedPair = Merge & { key: string; count: number }

export type Tokenizer = {
  /** In the order they were learned, which is the order they apply. */
  merges: Merge[]
  /** The id of every token it knows. Any other character is UNKNOWN_ID. */
  ids: ReadonlyMap<string, number>
  /** How many words of text it learned from. */
  words: number
}

/** A tokenizer as text: `left+right` merges, with a mark for each space. */
export type SavedTokenizer = {
  /** Every character it knows, in order. */
  characters: string
  merges: string
  words: number
}

/** The text after some of its merges. */
export type Stage = {
  tokens: Token[]
  /** The merge that led here, and how many places it changed. */
  joined: (Merge & { places: number }) | null
}

/** A text at every step, from single characters to its final tokens. */
export type Split = {
  characters: string[]
  stages: [Stage, ...Stage[]]
}

/** Sizes of the drawing, in viewBox units. */
export type Frame = {
  width: number
  /** Rows kept even for a short text, so every sample has the same height. */
  minRows: number
  /** Keeps the tiles' stroke inside the viewBox. */
  inset: number
  /** The width of one monospaced character. */
  column: number
  /** Space inside a tile, left and right of its text. */
  padding: number
  gap: number
  tileHeight: number
  rowHeight: number
  fontSize: number
  /** How far the marks of the latest join reach into a tile. */
  notch: number
  /** From the bottom of a tile to the baseline of its id. */
  idOffset: number
  idFontSize: number
}

export type PlacedToken = {
  token: Token
  x: number
  row: number
  width: number
}

/**
 * One character and the tile that starts at it. A character inside a longer
 * token keeps its tile folded away, so undoing a merge is the same motion
 * played backwards.
 */
export type Cell = {
  index: number
  character: string
  /** The center of the character. */
  x: number
  /** The space it may fill, whatever font the browser draws it with. */
  width: number
  /** The top of its row. */
  y: number
  tile: {
    x: number
    width: number
    shown: boolean
    /** Where the two halves met, from the left of the tile. */
    seam: number | null
    /** Shown only once no merges are left. */
    id: number | null
  }
}

export type Drawing = {
  frame: Frame
  height: number
  cells: Cell[]
}

/** A number about the current step, ready to show. */
export type Stat = {
  id: 'characters' | 'tokens' | 'charactersPerToken'
  value: string
}

export type TokenSplitterDrawingProps = {
  /** Motion explains a merge; a new text starts from its own drawing. */
  text: string
  /** The same step laid out for a phone and for a wide column. */
  narrow: Drawing
  wide: Drawing
  description: string
  transition: Transition
}

/** Everything the lab shows. The hook decides and the components draw. */
export type TokenSplitterView = {
  drawing: TokenSplitterDrawingProps
  legend: string
  stats: Stat[]
  stepper: {
    step: number
    max: number
    display: string
    onStepChange: (step: number) => void
  }
  samples: {
    /** Empty when the reader wrote their own text. */
    value: string
    options: { value: string; label: string }[]
    onValueChange: (id: string) => void
  }
  field: {
    value: string
    /** Only when the text is not in the language of the page. */
    lang: Locale | undefined
    onValueChange: (text: string) => void
  }
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
  simulated: string
}
