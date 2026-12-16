import Link from 'next/link'

import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import type { LessonRef } from '@/lib/catalog/types'
import { coursePath } from '@/lib/catalog/utils'
import type { Course } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import { COURSE_MAP_ID } from '@/lib/course/constants'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'
import { LESSON_TEXT } from '@/lib/lesson/constants'

type LessonPagerProps = {
  course: Course
  previous: LessonRef | null
  next: LessonRef | null
  locale: Locale
}

/** With no lesson ahead, the way on is the course map. */
export const LessonPager = ({
  course,
  previous,
  next,
  locale,
}: LessonPagerProps) => {
  const onward = next
    ? {
        label: LESSON_TEXT.next,
        title: next.title,
        href: localePath(next.path, locale),
      }
    : {
        label: LESSON_TEXT.courseMap,
        title: course.title,
        href: `${localePath(coursePath(course.id), locale)}#${COURSE_MAP_ID}`,
      }
  const style =
    'group flex items-center gap-4 rounded-3xl border p-5 hover:border-signal sm:p-6'
  return (
    <nav
      aria-label={LESSON_TEXT.pager[locale]}
      className='grid gap-4 sm:grid-cols-2'
    >
      {previous ? (
        <Link href={localePath(previous.path, locale)} className={style}>
          <ArrowLeftIcon className='size-6 shrink-0 text-signal' />
          <span className='min-w-0'>
            <span className='block text-sm'>
              {LESSON_TEXT.previous[locale]}
            </span>
            <span className='block text-lg leading-snug font-semibold text-pretty'>
              {plainText(previous.title[locale])}
            </span>
          </span>
        </Link>
      ) : null}
      <Link
        href={onward.href}
        className={cn(style, 'justify-between sm:col-start-2 sm:text-right')}
      >
        <span className='min-w-0 sm:ml-auto'>
          <span className='block text-sm'>{onward.label[locale]}</span>
          <span className='block text-lg leading-snug font-semibold text-pretty'>
            {plainText(onward.title[locale])}
          </span>
        </span>
        <ArrowRightIcon className='size-6 shrink-0 text-signal' />
      </Link>
    </nav>
  )
}
