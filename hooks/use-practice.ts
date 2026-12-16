import { useProgress } from '@/hooks/use-progress'
import type { Question } from '@/lib/content/schema'
import type { LessonKey } from '@/lib/progress/types'
import { lessonProgress } from '@/lib/progress/utils'

/** Which practice questions the reader has solved, and how to save one. */
export const usePractice = (lessonKey: LessonKey, questions: Question[]) => {
  const saved = useProgress(
    (state) => lessonProgress(state, lessonKey).practice,
  )
  const recordPractice = useProgress((state) => state.recordPractice)
  const isSolved = (questionId: string) => saved[questionId] === 'right'

  return {
    isSolved,
    solvedCount: questions.filter((question) => isSolved(question.id)).length,
    onAnswer: (questionId: string, right: boolean) =>
      recordPractice(lessonKey, questionId, right),
  }
}
