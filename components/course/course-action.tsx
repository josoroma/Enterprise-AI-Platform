'use client'

import Link from 'next/link'

import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { useCourseResume } from '@/hooks/use-course-resume'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { OpenLesson } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'

type CourseActionProps = {
  courseId: string
  /** The lessons with a page, in teaching order. */
  lessons: OpenLesson[]
  locale: Locale
}

/** Starts the course, or continues it where this reader left it. */
export const CourseAction = ({
  courseId,
  lessons,
  locale,
}: CourseActionProps) => {
  const lesson = useCourseResume(courseId, lessons, locale)
  if (!lesson)
    return <p className='font-medium'>{COURSE_TEXT.noLessons[locale]}</p>
  return (
    <div className='grid grid-cols-1 justify-items-start gap-3'>
      <Button size='lg' render={<Link href={lesson.path} />}>
        {COURSE_TEXT[lesson.started ? 'resume' : 'start'][locale]}
        <ArrowRightIcon className='size-5' />
      </Button>
      <p className='text-sm leading-relaxed text-muted-foreground'>
        {COURSE_TEXT[lesson.started ? 'lastLesson' : 'firstLesson'][locale]}{' '}
        {lesson.title}
      </p>
    </div>
  )
}
