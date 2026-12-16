import type { Transition } from 'motion/react'
import type { RefObject } from 'react'

import type { LabGoalProps, LabSpecOf } from '@/lib/labs/types'

export type Spec = LabSpecOf<'decision-path'>
export type Question = Spec['questions'][number]
export type Answer = Question['answers'][number]
export type End = Spec['ends'][number]
export type Case = Spec['cases'][number]

export type PathState = {
  /** The id of the case on screen. */
  current: string
  /** Right answers each case has so far. A case left halfway keeps its own. */
  steps: Record<string, number>
  /** Answers to the open question that the case contradicts. */
  missed: string[]
  /** Cases that reached their end once, even if the reader went back since. */
  solved: string[]
}

/** Where a case is: the answers given and the question or end they lead to. */
export type Walk = {
  passed: {
    question: Question
    answer: Answer
    why: Case['path'][number]['why']
  }[]
  open: Question | null
  end: End | null
}

/** A page of 320px, the rest of the phones, and a computer. */
export type FrameSize = 'small' | 'narrow' | 'wide'

/** Sizes of the drawing, in viewBox units. */
export type Frame = {
  width: number
  /** Space above the first row and below the last one. */
  edge: number
  /** The center of the first question. */
  left: number
  radius: number
  /** How far right each question is from the one before it, unless its answer needs more. */
  step: number
  /** The room all the steps share, when the answers do not set their length. */
  span: number
  /** From the last question to the ends, when `endsAt` does not say where. */
  tail: number
  endsAt: number | null
  /** From the end of a line to the name beside it. */
  textGap: number
  /** The radius of a turn. */
  corner: number
  fontSize: number
  leading: number
  minRow: number
  rowGap: number
  /** The least height of the box that frames a name. */
  minBox: number
  /** From a line up to its answer: one that goes to an end, or to a question. */
  labelGap: { exit: number; step: number }
  /**
   * Each step is as long as the answer written on it, so a question can go on
   * the same row as the one that leads to it.
   */
  sharesRows: boolean
  /** The radius of the mark a solved case leaves. */
  mark: number
  /**
   * How wide the gray line gets with the cases that went through it, and how
   * long it takes to narrow where some of them leave.
   */
  stream: { base: number; perCase: number; taper: number }
}

export type Point = { x: number; y: number }

export type PlacedQuestion = Point & { id: string; number: number }

export type PlacedEnd = Point & {
  id: string
  /** Its name, in the lines it takes. */
  lines: string[]
  /** The box that frames the name once a case arrives. */
  box: { y: number; height: number }
}

/** The line of one answer. Only one answer leads to each question or end. */
export type PlacedBranch = {
  /** The id of what it leads to. */
  id: string
  from: string
  path: string
  /** Where its answer is written. */
  label: Point & { text: string }
  /** Where a cross closes it. */
  gate: Point
}

/** A piece of line, and the branches that go through it. */
export type PlacedPiece = {
  id: string
  path: string
  branches: string[]
  /** On the way down, where the branch before it left, and all that got there. */
  joint: (Point & { branches: string[] }) | null
}

export type Tree = {
  frame: Frame
  height: number
  questions: PlacedQuestion[]
  ends: PlacedEnd[]
  branches: PlacedBranch[]
  pieces: PlacedPiece[]
}

/**
 * `taken`: on the case's path. `open`: an answer the reader can give. `closed`:
 * one the case contradicts. `ahead`: still possible. `aside`: no longer.
 */
export type BranchLook = 'taken' | 'open' | 'closed' | 'ahead' | 'aside'

export type QuestionLook = 'passed' | 'open' | 'ahead' | 'aside'

export type EndLook = 'reached' | 'ahead' | 'aside'

export type BranchView = PlacedBranch & { look: BranchLook }

export type PieceView = {
  id: string
  path: string
  /** Its gray line, a bit longer if others go on from it, so no gap shows. */
  band: string
  /** Of the branches that share it, the look that counts most. */
  look: BranchLook
  /** How wide its gray line is, from the solved cases that went this way. */
  width: number
  /** The outline that takes its gray line from the width above it to its own. */
  taper: string | null
}

export type QuestionView = PlacedQuestion & { look: QuestionLook }

export type EndView = PlacedEnd & {
  look: EndLook
  /** The centers of the marks of the solved cases, from the end back. */
  marks: Point[]
}

/** The dot that runs along the latest branch, or tries a closed one. */
export type Run = { id: string; path: string; returns: boolean }

export type TreeView = {
  frame: Frame
  height: number
  questions: QuestionView[]
  ends: EndView[]
  branches: BranchView[]
  pieces: PieceView[]
  run: Run | null
}

export type AnswerView = { id: string; label: string; isMissed: boolean }

export type Duty = { id: string; end: string; note: string; isNew: boolean }

/** Everything the lab shows. The hook decides and the components draw. */
export type DecisionPathView = {
  casesRef: RefObject<HTMLDivElement | null>
  promptRef: RefObject<HTMLParagraphElement | null>
  cases: {
    value: string
    cases: { id: string; text: string; isDone: boolean }[]
    onValueChange: (id: string) => void
  }
  prompt: {
    /** The case in words, which names the group of its question. */
    caseText: string
    /** The number of the open question, or null at an end. */
    number: number | null
    /** The open question, or the name of the end. */
    text: string
    /** How many questions the case took to get to its end. */
    detail: string | null
    answers: AnswerView[]
    /** Why the last answer is ruled out, for a phone: the reading is far down. */
    reason: string | null
    /** What follows an end: another case, or all of them again. */
    next: { label: string; isRestart: boolean; onPress: () => void } | null
    canGoBack: boolean
    onAnswer: (id: string) => void
    onBack: () => void
  }
  drawing: {
    trees: Record<FrameSize, TreeView>
    picture: string
    transition: Transition
  }
  legend: string | null
  duties: Duty[]
  goal: Omit<LabGoalProps, 'locale'>
  reading: string
  simulated: string
}
