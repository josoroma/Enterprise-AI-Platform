'use client'

import { useCourseDoneCount } from '@/hooks/use-course-done-count'
import { COURSE_TEXT } from '@/lib/course/constants'
import { partText } from '@/lib/course/utils'
import type { Locale } from '@/lib/i18n/types'

type CourseDoneCountProps = {
  courseId: string
  /** The lessons that can be done today: the written ones. */
  lessonIds: string[]
  locale: Locale
}

export const CourseDoneCount = ({
  courseId,
  lessonIds,
  locale,
}: CourseDoneCountProps) => (
  <p>
    {COURSE_TEXT.lessonsDone[locale]}{' '}
    <span className='font-medium tabular-nums'>
      {partText(
        useCourseDoneCount(courseId, lessonIds),
        lessonIds.length,
        locale,
      )}
    </span>
  </p>
)
