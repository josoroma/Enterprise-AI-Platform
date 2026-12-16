import { useState } from 'react'

import { useProgress } from '@/hooks/use-progress'
import { useQuestionFocus } from '@/hooks/use-question-focus'
import type { Question } from '@/lib/content/schema'
import type { LessonKey } from '@/lib/progress/types'
import { lessonProgress } from '@/lib/progress/utils'
import type { Answers, QuestionPhase } from '@/lib/questions/types'
import {
  gradeQuiz,
  isComplete,
  promptId,
  unansweredPositions,
} from '@/lib/questions/utils'

/** A quiz with every question on the page and one score at the end. */
export const useQuiz = (lessonKey: LessonKey, questions: Question[]) => {
  const saved = useProgress((state) => lessonProgress(state, lessonKey).quiz)
  const recordQuiz = useProgress((state) => state.recordQuiz)
  const [answers, setAnswers] = useState<Answers>({})
  const [phase, setPhase] = useState<QuestionPhase>('choosing')
  // What a screen reader hears: the list when the score is asked for, and not
  // again after every answer that shortens it.
  const [announced, setAnnounced] = useState<number[]>([])
  const { resultRef, promptRef } = useQuestionFocus(phase === 'answered')
  const chosenFor = (question: Question) => answers[question.id] ?? []
  const missing =
    phase === 'missing' ? unansweredPositions(questions, answers) : []

  return {
    saved,
    grade: phase === 'answered' ? gradeQuiz(questions, answers) : null,
    missing,
    announced,
    resultRef,
    promptRef,
    chosenFor,
    phaseOf: (question: Question): QuestionPhase =>
      phase === 'missing' && isComplete(question, chosenFor(question))
        ? 'choosing'
        : phase,
    onChoose: (questionId: string, optionIds: string[]) => {
      setAnswers((current) => ({ ...current, [questionId]: optionIds }))
      setAnnounced([])
    },
    onSubmit: () => {
      const positions = unansweredPositions(questions, answers)
      const [firstMissing] = positions
      const question = firstMissing ? questions[firstMissing - 1] : undefined
      if (question) {
        setPhase('missing')
        setAnnounced(positions)
        document.getElementById(promptId(question.id))?.focus()
        return
      }
      setPhase('answered')
      recordQuiz(lessonKey, gradeQuiz(questions, answers).score)
    },
    onRetry: () => {
      setAnswers({})
      setPhase('choosing')
    },
  }
}
