'use client'

import { CheckIcon } from '@/components/ui/check-icon'
import { useLessonDone } from '@/hooks/use-lesson-done'
import { useLessonVisit } from '@/hooks/use-lesson-visit'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import type { LessonKey } from '@/lib/progress/types'

type LessonStatusProps = {
  lessonKey: LessonKey
  /** The lesson's path without the language prefix. */
  path: string
  locale: Locale
}

/**
 * Whether the lesson is done. Showing it also saves this lesson as the last one
 * opened in the course.
 */
export const LessonStatus = ({
  lessonKey,
  path,
  locale,
}: LessonStatusProps) => {
  useLessonVisit(lessonKey.courseId, path)
  const done = useLessonDone(lessonKey)
  return (
    <span className='inline-flex items-center gap-2'>
      <span
        aria-hidden
        className={cn(
          'grid size-5 place-items-center rounded-full border-2',
          done ? 'border-success text-success' : 'border-foreground/60',
        )}
      >
        {done ? <CheckIcon className='size-3.5' /> : null}
      </span>
      {LESSON_TEXT[done ? 'done' : 'pending'][locale]}
    </span>
  )
}
