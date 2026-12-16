import { useProgress } from '@/hooks/use-progress'
import type { OpenLesson, ResumePoint } from '@/lib/course/types'
import { resumePoint } from '@/lib/course/utils'
import type { Locale } from '@/lib/i18n/types'

/** Where this reader starts or continues a course. */
export const useCourseResume = (
  courseId: string,
  lessons: OpenLesson[],
  locale: Locale,
): ResumePoint | null =>
  resumePoint(
    lessons,
    useProgress((state) => state.courses[courseId]?.lastPath),
    locale,
  )
