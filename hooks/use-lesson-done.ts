import { useProgress } from '@/hooks/use-progress'
import type { LessonKey } from '@/lib/progress/types'
import { isLessonDone, lessonProgress } from '@/lib/progress/utils'

export const useLessonDone = (lessonKey: LessonKey): boolean =>
  useProgress((state) => isLessonDone(lessonProgress(state, lessonKey)))
