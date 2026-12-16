'use client'

import { CheckIcon } from '@/components/ui/check-icon'
import { useLessonDone } from '@/hooks/use-lesson-done'
import { COURSE_TEXT } from '@/lib/course/constants'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'

type LessonStatusProps = {
  courseId: string
  lessonId: string
  minutes: number
  locale: Locale
}

/** How long a lesson takes, and whether this reader has done it. */
export const LessonStatus = ({
  courseId,
  lessonId,
  minutes,
  locale,
}: LessonStatusProps) => (
  <span className='flex items-center gap-3 text-sm'>
    {useLessonDone({ courseId, lessonId }) ? (
      <span className='flex items-center gap-1 font-medium text-success'>
        <CheckIcon className='size-4' />
        {COURSE_TEXT.done[locale]}
      </span>
    ) : null}
    <span className='text-muted-foreground tabular-nums'>
      {formatNumber(minutes, locale)} {COURSE_TEXT.minutes[locale]}
    </span>
  </span>
)
