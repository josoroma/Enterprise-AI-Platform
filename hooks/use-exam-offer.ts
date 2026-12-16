import { useProgress } from '@/hooks/use-progress'
import { bestAttempt, examProgress, examStage } from '@/lib/progress/utils'

/** Where a reader is with the practice exam, for the page of its course. */
export const useExamOffer = (courseId: string) => {
  const { attempt, history } = useProgress((state) =>
    examProgress(state, courseId),
  )
  return { stage: examStage(attempt), best: bestAttempt(history) }
}
