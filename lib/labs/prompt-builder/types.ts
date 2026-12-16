import type { Transition } from 'motion/react'

import type { Choices } from '@/lib/labs/rules'
import type { PromptBuilderSpec } from '@/lib/labs/schema'
import type { LabGoalProps } from '@/lib/labs/types'

export type Variant = Line['variants'][number]

export type Line = PromptBuilderSpec['lines'][number]

export type Need = PromptBuilderSpec['needs'][number]

export type Piece = PromptBuilderSpec['pieces'][number]

export type Mark = Variant['mark']

/** A request as it was sent. Invented lines alternate between their two texts. */
export type Sent = { choices: Choices; run: number }

export type PromptState = {
  now: Sent
  /** What was sent before the last action, to tell what it changed. */
  before: Sent | null
  /** The last version of each piece, which comes back when it is put in. */
  kept: Choices
  /** The last request that met the challenge. */
  met: Choices | null
}

export type AnswerLine = {
  id: string
  number: number
  text: string
  mark: Mark
  /** The pieces it comes from, in their order. An invented line can use one. */
  from: string[]
  /** What the last action did to it. */
  status: 'changed' | 'new' | null
}

/** The numbers of the lines each action changed. */
export type Changes = {
  changed: number[]
  added: number[]
  /** As they were numbered before. */
  removed: number[]
  same: number
}

/** A part of the request with the letter that names it everywhere. */
export type Part = {
  id: string
  letter: string
  label: string
  tokens: number
}

export type Frame = {
  width: number
  labelHeight: number
  barHeight: number
  outHeight: number
  gap: number
  fontSize: number
  /** Blocks say their name when it fits, besides their letter. */
  hasNames: boolean
}

export type Box = { x: number; y: number; width: number; height: number }

/** A part, or the piece of it that falls on one row. */
export type Block = Box & {
  key: string
  letter: string | null
  name: string[]
  /** The request itself, which is always there. */
  isRequest: boolean
  isOut: boolean
}

export type WindowDrawing = {
  frame: Frame
  height: number
  bar: Box
  /** The part of the bar kept for the answer. */
  answer: Box
  blocks: Block[]
}

/** The left edge of a port, its width and the height of its center. */
export type Place = { x: number; y: number; width: number }

/** Where the page put the ports of the pieces and of the lines. */
export type Places = {
  width: number
  height: number
  pieces: Record<string, Place>
  lines: Record<string, Place>
}

export type Thread = {
  key: string
  path: string
  mark: Extract<Mark, 'given' | 'copied' | 'gap'>
}

export type Version = {
  id: string
  label: string
  text: string
  tokens: string
}

export type PieceView = {
  id: string
  letter: string
  label: string
  /** The tokens it has, or would have if it went along. */
  size: string
  isOn: boolean
  versions: Version[]
  /** The version that goes along. Empty when none does. */
  version: string
  onToggle: (isOn: boolean) => void
  onVersionChange: (version: string) => void
}

export type NeedView = {
  id: string
  label: string
  isMet: boolean
  note: string | null
}

export type PromptBuilderView = {
  window: {
    title: string
    status: string
    isOver: boolean
    picture: string
    /** How much of the window is for each. */
    forRequest: string
    forAnswer: string
    narrow: WindowDrawing
    wide: WindowDrawing
  } | null
  request: { letter: string; label: string; text: string; size: string }
  total: string
  pieces: PieceView[]
  /** `null` while the request does not fit. */
  lines: AnswerLine[] | null
  /** What the last action took out of the answer. */
  gone: AnswerLine['text'][]
  noAnswer: string
  threads: Thread[]
  attachPlane: (plane: HTMLElement | null) => void
  places: Places | null
  needs: { title: string; items: NeedView[] }
  goal: Pick<LabGoalProps, 'reached' | 'text'>
  reading: string
  simulated: string
  transition: Transition
  glow: Transition
  isAtStart: boolean
  onAskAgain: () => void
  onRestart: () => void
}
