import Link from 'next/link'

import { COURSE_TEXT } from '@/lib/course/constants'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import type { ExamLesson } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'

type LessonLinkProps = { lesson: ExamLesson; locale: Locale }

/** The lesson that teaches a question, or its title while it is planned. */
export const LessonLink = ({ lesson, locale }: LessonLinkProps) =>
  lesson.path === null ? (
    <span className='inline-block py-2.5 leading-normal text-pretty'>
      {lesson.title}{' '}
      <span className='text-sm whitespace-nowrap text-muted-foreground'>
        {COURSE_TEXT.inPreparation[locale]}
      </span>
    </span>
  ) : (
    <Link
      href={lesson.path}
      prefetch={false}
      className={cn(
        'inline-block py-2.5 leading-normal text-pretty',
        TEXT_LINK,
      )}
    >
      {lesson.title}
    </Link>
  )
