import { useState } from 'react'
import { flushSync } from 'react-dom'

import { useProgress } from '@/hooks/use-progress'
import type { Question } from '@/lib/content/schema'
import type { LessonKey } from '@/lib/progress/types'
import { lessonProgress } from '@/lib/progress/utils'
import type { Answers } from '@/lib/questions/types'
import {
  gradeQuiz,
  isComplete,
  promptId,
  unansweredPositions,
} from '@/lib/questions/utils'

/**
 * A quiz with every question on the page. Each answer is explained at once and
 * stays, and the last one gives the score.
 */
export const useQuiz = (lessonKey: LessonKey, questions: Question[]) => {
  const saved = useProgress((state) => lessonProgress(state, lessonKey).quiz)
  const recordQuiz = useProgress((state) => state.recordQuiz)
  const [answers, setAnswers] = useState<Answers>({})
  const [round, setRound] = useState(1)
  const missing = unansweredPositions(questions, answers)
  const chosenFor = (question: Question) => answers[question.id] ?? []

  return {
    saved,
    /** Changes when the quiz starts again, to draw its questions anew. */
    round,
    grade: missing.length === 0 ? gradeQuiz(questions, answers) : null,
    /** Empty until the reader starts: then, what is left to answer. */
    missing: missing.length === questions.length ? [] : missing,
    chosenFor,
    isAnswered: (question: Question) =>
      isComplete(question, chosenFor(question)),
    onChoose: (questionId: string, optionIds: string[]) => {
      const next = { ...answers, [questionId]: optionIds }
      setAnswers(next)
      if (unansweredPositions(questions, next).length === 0)
        recordQuiz(lessonKey, gradeQuiz(questions, next).score)
    },
    onRetry: () => {
      flushSync(() => {
        setAnswers({})
        setRound(round + 1)
      })
      const [first] = questions
      if (first) document.getElementById(promptId(first.id))?.focus()
    },
  }
}
