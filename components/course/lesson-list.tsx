import Link from 'next/link'

import { LessonStatus } from '@/components/course/lesson-status'
import type { LessonRef } from '@/lib/catalog/types'
import { plainText } from '@/lib/content/utils'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type LessonListProps = { lessons: LessonRef[]; locale: Locale }

/**
 * A module's lessons in order. Only the written ones are links, and they are not
 * prefetched: a list would download every lesson in full as it scrolls by.
 */
export const LessonList = ({ lessons, locale }: LessonListProps) => (
  <ol className='divide-y'>
    {lessons.map(({ courseId, lessonId, title, path, minutes }) => (
      <li key={lessonId}>
        {minutes === null ? (
          <div className='flex min-h-12 flex-wrap items-baseline gap-x-6 py-3 text-muted-foreground'>
            <span className='flex-1 text-pretty'>
              {plainText(title[locale])}
            </span>
            <span className='text-sm'>{COURSE_TEXT.inPreparation[locale]}</span>
          </div>
        ) : (
          <Link
            href={localePath(path, locale)}
            prefetch={false}
            className='group flex min-h-12 flex-wrap items-baseline gap-x-6 rounded-sm py-3'
          >
            <span className='flex-1 font-medium text-pretty text-signal underline decoration-signal/40 underline-offset-4 group-hover:decoration-signal'>
              {plainText(title[locale])}
            </span>
            <LessonStatus
              courseId={courseId}
              lessonId={lessonId}
              minutes={minutes}
              locale={locale}
            />
          </Link>
        )}
      </li>
    ))}
  </ol>
)
