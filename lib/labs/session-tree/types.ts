import type { SessionTreeSpec } from '@/lib/labs/session-tree/schema'

export type Situation = SessionTreeSpec['cases'][number]
export type End = Situation['ends']['fork']

export type Way = 'resume' | 'fork' | 'fresh'

/** A way to go on. Only a resumed session is told what changed. */
export type Answer = { way: Way; isTold: boolean }

export type TreeState = {
  caseId: string
  answers: Readonly<Record<string, Answer>>
  solved: readonly string[]
}

/** What is wrong with a way to go on, or nothing. */
export type Cost = 'stale' | 'clutter' | 'mixed' | 'extra' | 'twice' | null

/** One file as a session knows it, or as it is on disk. */
export type PageView = {
  id: string
  /** As it was when the session read it, or as it is after the change. */
  isNew: boolean
  /** The session knows a version that is no longer on disk. */
  isOld: boolean
  /** Read today. */
  isRead: boolean
  /** The old version is still in the conversation, behind the new one. */
  hasOld: boolean
}

export type Link = 'start' | 'trunk' | 'branch' | 'summary' | 'open'

/** One session: its place in the tree and the files it knows. */
export type RowView = {
  id: string
  link: Link
  /** The name of the session, in code. */
  name: string
  /** What follows the name, or stands alone. */
  label: string
  note: string
  /** The ideas it works on: A, B or both. */
  letters: readonly string[]
  isRight: boolean | null
  pages: readonly PageView[]
}

export type TreeView = {
  past: readonly RowView[]
  disk: { label: string; note: string; pages: readonly PageView[] }
  next: readonly RowView[]
  description: string
}

/** Sizes of the drawing at one width. */
export type Frame = {
  width: number
  /** Where the original session and the ones that leave it go down. */
  lanes: readonly [number, number]
  /** The first page, the distance between two, and the size of one. */
  page: { x: number; width: number; height: number }
  /** Where the last page ends. */
  right: number
  /** From the top to the first row, and from each row to the next. */
  top: number
  gap: number
  /** The space the disk adds over and under itself. */
  room: number
  dot: number
  fontSize: number
}

export type Place = {
  past: readonly number[]
  disk: number
  next: readonly [number, number]
  height: number
}

export type ChoiceView = {
  way: Way
  label: string
  isChosen: boolean
  /** Whether it was right, once it is the one chosen. */
  isRight: boolean | null
}

export type CommandView = {
  /** Spoken before the command. */
  label: string
  commands: readonly string[]
  /** The first thing the person writes in the session. */
  message: string | null
}

export type VerdictView = {
  isRight: boolean
  verdict: string
  why: string
  receives: string
  gets: string
}
