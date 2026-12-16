import Link from 'next/link'

import { CourseAction } from '@/components/course/course-action'
import { LessonTally } from '@/components/course/lesson-tally'
import { coursePath, moduleRefs } from '@/lib/catalog/utils'
import type { Course } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import { countsText, lessonCounts, openLessons } from '@/lib/course/utils'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type CatalogCourseProps = {
  course: Course
  /** The only course gets the full width and shows its modules. */
  alone: boolean
  locale: Locale
}

export const CatalogCourse = ({
  course,
  alone,
  locale,
}: CatalogCourseProps) => {
  const modules = moduleRefs(course)
  const path = localePath(coursePath(course.id), locale)
  return (
    <article
      className={cn(
        'border-t pt-10',
        alone && 'grid grid-cols-1 gap-x-20 gap-y-12 lg:grid-cols-2 lg:pt-14',
      )}
    >
      <div>
        <h3
          className={cn(
            'font-semibold tracking-tight text-balance',
            alone ? 'text-3xl sm:text-4xl' : 'text-2xl sm:text-3xl',
          )}
        >
          <Link
            href={path}
            className='-my-1.5 inline-block max-w-full rounded-sm py-1.5 decoration-2 underline-offset-4 hover:underline'
          >
            {course.title[locale]}
          </Link>
        </h3>
        <p className='mt-4 max-w-[58ch] text-lg leading-relaxed text-pretty'>
          {course.summary[locale]}
        </p>
        <p className='mt-4 max-w-[58ch] leading-relaxed text-pretty text-muted-foreground'>
          {course.audience[locale]}
        </p>
        <p className='mt-4 font-medium'>
          {countsText(lessonCounts(modules), locale)}
        </p>
        <div className='mt-8'>
          <CourseAction
            courseId={course.id}
            lessons={openLessons(modules, locale)}
            locale={locale}
          />
        </div>
      </div>
      {alone ? (
        <div>
          <div className='flex flex-wrap items-baseline justify-between gap-x-6 pb-4'>
            <h4 className='text-lg font-semibold'>
              {COURSE_TEXT.modules[locale]}
            </h4>
            <p className='text-sm text-muted-foreground'>
              {COURSE_TEXT.lessonsReady[locale]}
            </p>
          </div>
          <ol>
            {modules.map((unit) => (
              <li key={unit.moduleId} className='border-t'>
                <Link
                  href={localePath(unit.path, locale)}
                  className='group flex min-h-14 flex-wrap items-center gap-x-6 rounded-sm py-3'
                >
                  <span className='flex-1 font-medium text-pretty decoration-signal/40 underline-offset-4 group-hover:underline'>
                    {unit.title[locale]}
                  </span>
                  <LessonTally unit={unit} locale={locale} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </article>
  )
}
