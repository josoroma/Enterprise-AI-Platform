import { useProgress } from '@/hooks/use-progress'
import { countDone } from '@/lib/progress/utils'

/** How many of these lessons the reader has done. */
export const useCourseDoneCount = (
  courseId: string,
  lessonIds: string[],
): number => useProgress((state) => countDone(state, courseId, lessonIds))
