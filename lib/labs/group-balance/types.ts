export type Person = { row: number[]; yes: boolean }

export type Group = 'many' | 'few'

/** Right answers in each group and among everyone, in whole percent. */
export type Scores = { many: number; few: number; all: number }

export type BalanceState = {
  /** The result by group is open. */
  isOpen: boolean
  /** The part of the training examples that come from the small group, in percent. */
  share: number
  hasExtra: boolean
  isSolved: boolean
  /** The scores before the last change, so the drawing knows who to turn first. */
  before: Scores
}

/** One person of a crowd, where they stand now. */
export type Figure = {
  key: string
  x: number
  y: number
  scale: number
  isShown: boolean
  isRight: boolean
  /** How long to wait before turning, in ms. */
  wait: number
}
