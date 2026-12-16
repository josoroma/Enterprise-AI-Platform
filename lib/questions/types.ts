import type { Question } from '@/lib/content/schema'

/** An option in one language. */
export type ShownOption = {
  id: string
  text: string
  correct: boolean
  why: string
}

/** A question in one language, which is all that a page shows of it. */
export type ShownQuestion = {
  id: string
  type: Question['type']
  prompt: string
  options: ShownOption[]
}

/** What it takes to grade an answer, in any language. */
export type AnswerKey = {
  id: string
  options: { id: string; correct: boolean }[]
}

/** Chosen option ids, by question id. */
export type Answers = Record<string, string[]>

/** `missing`: the reader asked for the result before choosing enough. */
export type QuestionPhase = 'choosing' | 'missing' | 'answered'

export type ReviewedOption = {
  option: ShownOption
  chosen: boolean
  mark: 'right' | 'wrong-choice' | 'wrong'
}

type ObjectiveScore = {
  objectiveId: string
  right: number
  total: number
}

export type QuizGrade = {
  right: number
  total: number
  /** Share of right answers, from 0 to 1. */
  score: number
  objectives: ObjectiveScore[]
}

/** `stillDone`: below the bar this time, in a lesson passed before. */
export type QuizOutcome = 'passed' | 'stillDone' | 'notPassed'

/** An objective and the sections that teach it. */
export type ReviewObjective = {
  id: string
  text: string
  sections: { anchor: string; title: string }[]
}

/** A pass through the flashcards. `again` waits for the next round. */
export type Deck = {
  round: number
  cardIds: string[]
  position: number
  again: string[]
}
