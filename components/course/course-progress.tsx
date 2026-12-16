'use client'

import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { useCourseReset } from '@/hooks/use-course-reset'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { Locale } from '@/lib/i18n/types'

type CourseProgressProps = {
  courseId: string
  /** The course has a practice exam, whose attempts are erased too. */
  hasExam?: boolean
  locale: Locale
}

/** Where progress is kept, and the way to erase it. */
export const CourseProgress = ({
  courseId,
  hasExam,
  locale,
}: CourseProgressProps) => {
  const { hasProgress, erased, onAnswer } = useCourseReset(courseId)
  return (
    <section
      aria-labelledby='progress-title'
      className='flex flex-col gap-x-12 gap-y-5 border-t pt-8 sm:flex-row sm:items-center sm:justify-between'
    >
      <div>
        <h2 id='progress-title' className='text-lg font-semibold'>
          {COURSE_TEXT.progress[locale]}
        </h2>
        <p className='mt-1 text-muted-foreground'>
          {COURSE_TEXT.progressNote[locale]}
        </p>
        <p aria-live='polite' className='font-medium'>
          {erased ? COURSE_TEXT.erased[locale] : null}
        </p>
      </div>
      <AlertDialog onOpenChange={onAnswer}>
        {/* It stays focusable when disabled: focus returns here after erasing. */}
        <AlertDialogTrigger
          disabled={!hasProgress}
          focusableWhenDisabled
          render={<Button variant='outline' className='self-start' />}
        >
          {COURSE_TEXT.erase[locale]}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogTitle>
            {COURSE_TEXT.eraseQuestion[locale]}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {COURSE_TEXT[hasExam ? 'eraseExamWarning' : 'eraseWarning'][locale]}
          </AlertDialogDescription>
          <div className='mt-3 flex flex-wrap justify-end gap-3'>
            <AlertDialogClose render={<Button variant='outline' />}>
              {COURSE_TEXT.keep[locale]}
            </AlertDialogClose>
            <AlertDialogClose value='confirm' render={<Button />}>
              {COURSE_TEXT.erase[locale]}
            </AlertDialogClose>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </section>
  )
}
