import type { ExamQuestion, Lesson, Question } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { sectionAnchor } from '@/lib/lesson/utils'
import { isQuizPassed } from '@/lib/progress/utils'
import type {
  AnswerKey,
  Answers,
  Deck,
  QuizGrade,
  QuizOutcome,
  ReviewedOption,
  ReviewObjective,
  ShownQuestion,
} from '@/lib/questions/types'
import { seededShuffle } from '@/lib/random/utils'

/** The id of a question's prompt, which names its group of options. */
export const promptId = (questionId: string): string =>
  `question-${questionId}-prompt`

/** A question in the language of the page. */
export const shownQuestion = (
  { id, type, prompt, options }: Question | ExamQuestion,
  locale: Locale,
): ShownQuestion => ({
  id,
  type,
  prompt: prompt[locale],
  options: options.map((option) => ({
    id: option.id,
    text: option.text[locale],
    correct: option.correct,
    why: option.why[locale],
  })),
})

/** The options as the page shows them: shuffled, and always the same way. */
export const shuffledOptions = <Shown>(question: {
  id: string
  options: Shown[]
}): Shown[] => seededShuffle(question.options, question.id)

/** How many options the reader has to choose. */
export const choicesNeeded = (question: AnswerKey): number =>
  question.options.filter((option) => option.correct).length

export const isComplete = (question: AnswerKey, chosen: string[]): boolean =>
  chosen.length === choicesNeeded(question)

/** Right only with the exact set of right options. No partial credit. */
export const isRight = (question: AnswerKey, chosen: string[]): boolean =>
  question.options.every(
    (option) => option.correct === chosen.includes(option.id),
  )

export const toggleChoice = (
  chosen: string[],
  optionId: string,
  on: boolean,
): string[] => {
  const others = chosen.filter((id) => id !== optionId)
  return on ? [...others, optionId] : others
}

/**
 * How to bring a result into view: a tall one from its first line, so the
 * reader starts at the top, and a short one by moving the page the least.
 */
export const scrollBlock = (
  height: number,
  windowHeight: number,
): 'start' | 'nearest' => (height < windowHeight * 0.75 ? 'nearest' : 'start')

/**
 * Every option with its mark. What the reader chose comes first, since that is
 * the why they want to read, then what was right, then the rest.
 */
export const reviewOptions = (
  question: ShownQuestion,
  chosen: string[],
): ReviewedOption[] => {
  const rank = ({ chosen, mark }: ReviewedOption) =>
    chosen ? 0 : mark === 'right' ? 1 : 2
  return shuffledOptions(question)
    .map((option): ReviewedOption => {
      const isChosen = chosen.includes(option.id)
      if (option.correct) return { option, chosen: isChosen, mark: 'right' }
      return {
        option,
        chosen: isChosen,
        mark: isChosen ? 'wrong-choice' : 'wrong',
      }
    })
    .toSorted((a, b) => rank(a) - rank(b))
}

/** Positions, from 1, of the questions that still need an answer. */
export const unansweredPositions = (
  questions: AnswerKey[],
  answers: Answers,
): number[] =>
  questions.flatMap((question, index) =>
    isComplete(question, answers[question.id] ?? []) ? [] : [index + 1],
  )

export const gradeQuiz = (
  questions: Question[],
  answers: Answers,
): QuizGrade => {
  const isRightAnswer = (question: Question) =>
    isRight(question, answers[question.id] ?? [])
  const right = questions.filter(isRightAnswer).length
  const objectiveIds = [...new Set(questions.map((item) => item.objective))]
  return {
    right,
    total: questions.length,
    score: questions.length === 0 ? 0 : right / questions.length,
    objectives: objectiveIds.map((objectiveId) => {
      const own = questions.filter((item) => item.objective === objectiveId)
      return {
        objectiveId,
        right: own.filter(isRightAnswer).length,
        total: own.length,
      }
    }),
  }
}

/** What this score means for the lesson, given the best one saved. */
export const quizOutcome = (score: number, best: number): QuizOutcome => {
  if (isQuizPassed(score)) return 'passed'
  return isQuizPassed(best) ? 'stillDone' : 'notPassed'
}

/** Where to go back to for each objective: the sections that teach it. */
export const reviewObjectives = (
  lesson: Lesson,
  locale: Locale,
): ReviewObjective[] =>
  lesson.objectives.map((objective) => ({
    id: objective.id,
    text: plainText(objective.text[locale]),
    sections: lesson.sections
      .filter((section) => objective.sections.includes(section.id))
      .map((section) => ({
        anchor: sectionAnchor(section.id),
        title: plainText(section.title[locale]),
      })),
  }))

export const startDeck = (cardIds: string[]): Deck => ({
  round: 1,
  cardIds,
  position: 0,
  again: [],
})

/** Null once the reader knows every card. */
export const currentCard = (deck: Deck): string | null =>
  deck.cardIds[deck.position] ?? null

/** Moves on. Cards to review come back together when the round ends. */
export const judgeCard = (deck: Deck, known: boolean): Deck => {
  const cardId = currentCard(deck)
  if (cardId === null) return deck
  const again = known ? deck.again : [...deck.again, cardId]
  const position = deck.position + 1
  const roundEnds = position === deck.cardIds.length
  return roundEnds && again.length > 0
    ? { round: deck.round + 1, cardIds: again, position: 0, again: [] }
    : { ...deck, position, again }
}
