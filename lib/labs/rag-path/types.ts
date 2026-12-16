import type { Transition } from 'motion/react'

import type { LabGoalProps } from '@/lib/labs/types'
import type { CUTS } from '@/lib/labs/rag-path/constants'
import type { RagPathSpec } from '@/lib/labs/schema'

/** How much a text speaks about each topic, by its id. */
export type Topics = Sentence['about']

export type Sentence = RagDocument['sentences'][number]

export type RagDocument = RagPathSpec['documents'][number]

export type Passage = {
  document: string
  /** Positions of its sentences in the document. */
  from: number
  to: number
  about: Topics
  facts: string[]
}

export type RankedPassage = Passage & { place: number; similarity: number }

export type Cut = (typeof CUTS)[number]

export type Question = RagPathSpec['questions'][number]
export type Answer = Question['answers'][number]
export type Result = Answer['result']

export type Setup = { cut: Cut; count: number; isSynced: boolean }

export type RagPathState = {
  questionId: string
  setup: Setup
  /** From 0, the documents as they are, to LAST_STEP, the answer. */
  step: number
  /** Setups that have answered the first question. */
  tried: Setup[]
}

export type Box = { x: number; y: number; width: number; height: number }

export type Size = 'small' | 'narrow' | 'wide'

/** Where each part goes, in viewBox units. */
export type Frame = {
  width: number
  /** On a wide screen, the headings above the three columns. */
  top: number
  pages: {
    width: number
    /** The most that fit side by side. */
    columns: number
    gap: number
  }
  ranking: {
    x: number
    width: number
    /** The most rows it shows. The rest are only counted. */
    rows: number
    topics: { x: number; width: number }
    bar: { x: number; width: number }
  }
  prompt: {
    x: number
    width: number
    /** Passages side by side, or one under the other as in a text. */
    flow: 'across' | 'down'
    seat: number
    gap: number
  }
}

/** A text inside the drawing, one entry for each line of it. */
export type Label = { text: string; x: number; y: number }

export type PageLine = {
  key: number
  x: number
  y: number
  width: number
  /** Its passage is in the prompt now. */
  isSent: boolean
}

export type Page = {
  id: string
  letter: string
  box: Box
  title: Label[]
  isLoaded: boolean
  /** What a page that nobody has loaded says instead of its text. */
  notLoaded: Label[]
  lines: PageLine[]
}

/**
 * A passage on its way from its page to the ranking and to the prompt. There is
 * one for each sentence, and those inside a longer passage stay folded away, so
 * cutting differently moves the same pieces.
 */
export type Strip = {
  key: string
  code: string
  box: Box
  isShown: boolean
  /** Its code fits once it leaves the page. */
  hasCode: boolean
  /** The middle of the code, so it does not jump on its way to the prompt. */
  codeAt: { x: number; y: number }
  isSent: boolean
}

/** A sentence inside its passage. */
export type StripLine = {
  key: string
  x: number
  y: number
  width: number
  isShown: boolean
  /** The answer comes from it. */
  isUsed: boolean
}

/** One topic of a text: how much of it the text is about. */
export type TopicBar = {
  key: string
  x: number
  width: number
  height: number
  isAsked: boolean
}

export type Row = {
  code: string
  y: number
  height: number
  isSent: boolean
  topics: TopicBar[]
  bar: number
  value: string
}

export type Thread = { key: string; path: string; isEmpty: boolean }

export type Picture = {
  frame: Frame
  height: number
  pages: Page[]
  strips: Strip[]
  lines: StripLine[]
  question: {
    /** Where it waits, and where it is now. */
    from: Box
    at: Box
    topics: TopicBar[]
    baseline: number
  }
  rows: Row[]
  /** The frame around the passages that go to the prompt. */
  chosen: Box
  more: Label | null
  prompt: { box: Box; seats: Box[]; heading: Label; size: Label }
  /** From each chosen row to its seat, on a wide screen. */
  links: Thread[]
  /** From what the answer uses to the answer, below the drawing. */
  threads: Thread[]
}

export type Chunk = {
  code: string
  title: string
  sentences: {
    text: string
    /** The answer comes from it. */
    isUsed: boolean
  }[]
  similarity: string | null
}

/** Everything the lab shows. The hook decides and the components draw. */
export type RagPathView = {
  step: number
  pictures: Record<Size, Picture>
  description: string
  stepDisplay: string
  stepName: string
  answer: {
    result: Result
    word: string
    text: string
    cites: string | null
  } | null
  chunks: { sent: Chunk[]; others: Chunk[] }
  /** The answer is on screen, so only a screen reader hears it here again. */
  reading: { answer: string | null; text: string }
  goal: Omit<LabGoalProps, 'locale'>
  late: string
}

export type Motions = {
  move: Transition
  /** A passage's lines go before its code comes, so nothing crosses it out. */
  fade: Transition
  draw: Transition
}
