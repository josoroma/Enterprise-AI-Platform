import type { Transition } from 'motion/react'

import type { LabGoalProps } from '@/lib/labs/types'
import type { Choices } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'

export type PromptChange = PromptTestsSpec['changes'][number]
export type PromptCase = PromptTestsSpec['cases'][number]

/** What a run says about one case. */
export type Result = 'pass' | 'fail' | 'unreadable'

/** `waiting`: the draft changed and has not run yet. */
export type Mark = Result | 'waiting'

/** One time every case ran. A published one has a number and never goes. */
export type Run = { id: number; choices: Choices; version: number | null }

export type TestsState = {
  draft: Choices
  /** Every run before the latest, the oldest first. */
  past: readonly Run[]
  latest: Run
  /** The version the application uses. */
  live: number | null
  /** The newest version the application has used so far. */
  newestLive: number | null
  /** What the reader did last, which the reading talks about. */
  did: 'start' | 'edit' | 'run' | 'publish' | 'live'
  /** The case shown in detail. */
  open: string | null
  met: boolean
}

/** A run in the drawing. The last one is always the prompt being written. */
export type Column = {
  id: number
  label: string
  isNow: boolean
  isWaiting: boolean
  isLive: boolean
  version: number | null
  marks: readonly Mark[]
  passing: number
  /** The prompt, piece by piece, with the fixed part first. */
  parts: readonly { id: string; tokens: number }[]
  tokens: number
  /** The same, as the reader sees it. */
  size: string
}

/** Sizes of the drawing, in viewBox units. */
export type Frame = {
  width: number
  /** The draft has the last place, and each earlier run one of these. */
  slots: number
  slot: number
  now: number
  row: number
  radius: { now: number; past: number }
  thread: number
  head: number
  score: number
  size: number
  /** The tallest a prompt can be, with everything added. */
  bar: number
  barWidth: { now: number; past: number }
  fontSize: number
  /** The name over the last column, which has to fit in it. */
  nameFontSize: number
  nowFontSize: number
}

export type PlacedColumn = Column & { x: number; radius: number }

/**
 * The thread of a case from one run to the next. It is whole while the case
 * passes, frayed where it broke and new where it was fixed.
 */
export type ThreadKind = 'whole' | 'broken' | 'fixed' | 'none'

export type Thread = { id: number; kind: ThreadKind; path: string }

export type Bead = {
  id: number
  x: number
  scale: number
  mark: Mark
  /** How the latest run changed it. */
  change: Change | null
}

export type Change = 'fixed' | 'broken'

/** One case from its name to the draft. */
export type CaseLine = {
  /** Dots that lead from the name to its first mark, if there is room. */
  leader: string | null
  threads: Thread[]
  beads: Bead[]
}

export type Stack = {
  id: number
  x: number
  width: number
  blocks: { id: string; isBase: boolean; y: number; height: number }[]
}

export type Sheet = {
  frame: Frame
  columns: PlacedColumn[]
  lines: CaseLine[]
  stacks: Stack[]
  /** The middle of the version the application uses, while it is in view. */
  liveX: number | null
}

export type Band = { left: string; width: string }

/** A piece of text, with its language when it is not the page's. */
export type Said = { text: string; lang?: string }

export type CaseView = {
  id: string
  text: Said
  mark: Mark
  change: Change | null
  isOpen: boolean
  /** Goes before the answer, and says when it is from before the change. */
  intro: string
  answer: Said
  expected: Said | null
  reason: string
  /** What the latest run says about it. */
  answerMark: Result
  onToggle: () => void
}

export type ChangeView = {
  id: string
  label: string
  value: string
  options: { value: string; label: string }[]
  /** With one option, a switch says it all. */
  isSwitch: boolean
  onValueChange: (value: string) => void
}

export type PromptTestsView = {
  /** Starts the ids that tie each case to its answer. */
  id: string
  board: {
    narrow: Sheet
    wide: Sheet
    cases: CaseView[]
    description: string
    hasVersions: boolean
    isWaiting: boolean
    /** Nothing moves until the reader does something. */
    hasMoved: boolean
    transitions: Transitions
  }
  actions: {
    versions: {
      live: string
      options: { value: string; label: string }[]
      /** What the version in use brought, in the words of its team. */
      note: string
      publish: string
      canPublish: boolean
      onLiveChange: (version: string) => void
      onPublish: () => void
    } | null
    canRun: boolean
    onRun: () => void
  }
  changes: ChangeView[]
  prompt: {
    title: string
    size: string
    perDay: string | null
    lines: { id: string; text: string; isBase: boolean }[]
  }
  goal: Pick<LabGoalProps, 'reached' | 'text' | 'hint'>
  reading: Said[]
  isAtStart: boolean
  onRestart: () => void
}

export type Transitions = {
  move: Transition
  /** The marks of a run turn one after another, from top to bottom. */
  turn: (row: number) => Transition
}
