import Link from 'next/link'

import { LessonStatus } from '@/components/lesson/lesson-status'
import { RichText } from '@/components/lesson/rich-text'
import { coursePath, lessonPath, modulePath } from '@/lib/catalog/utils'
import type { Course, Lesson, Module, Source } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import { COURSE_TEXT } from '@/lib/course/constants'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import { formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import { lessonTasks } from '@/lib/course/utils'

type LessonHeaderProps = {
  course: Course
  module: Module
  lesson: Lesson
  sources: Source[]
  locale: Locale
}

export const LessonHeader = ({
  course,
  module: unit,
  lesson,
  sources,
  locale,
}: LessonHeaderProps) => {
  const places = [
    { title: course.shortTitle, path: coursePath(course.id) },
    { title: unit.title, path: modulePath(course.id, unit.id) },
  ]
  const tasks = lessonTasks(course, lesson)
  return (
    <header>
      <nav aria-label={LESSON_TEXT.breadcrumb[locale]}>
        <ol className='flex flex-wrap items-center gap-x-3 gap-y-2 text-sm'>
          {places.map((place, index) => (
            <li key={place.path} className='flex items-center gap-3'>
              <Link
                href={localePath(place.path, locale)}
                className={cn('inline-flex min-h-11 items-center', TEXT_LINK)}
              >
                {place.title[locale]}
              </Link>
              {index < places.length - 1 ? <span aria-hidden>/</span> : null}
            </li>
          ))}
        </ol>
      </nav>
      <h1 className='mt-4 max-w-[20ch] text-4xl leading-[1.08] font-semibold tracking-tight text-balance sm:text-5xl lg:text-6xl'>
        {plainText(lesson.title[locale])}
      </h1>
      <div className='mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)] lg:gap-16'>
        <div>
          <p className='max-w-[56ch] text-xl leading-relaxed text-pretty'>
            <RichText
              text={lesson.summary[locale]}
              terms={lesson.terms}
              sources={sources}
              locale={locale}
            />
          </p>
          <p className='mt-6 flex flex-wrap gap-x-8 gap-y-2 font-medium tabular-nums'>
            <span>{formatTime(lesson.minutes, 'minute', locale)}</span>
            <LessonStatus
              lessonKey={{ courseId: course.id, lessonId: lesson.id }}
              path={lessonPath(course.id, unit.id, lesson.id)}
              locale={locale}
            />
          </p>
        </div>
        <section
          aria-labelledby='objectives-title'
          className='border-t pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8'
        >
          <h2 id='objectives-title' className='font-semibold'>
            {LESSON_TEXT.objectives[locale]}
          </h2>
          <ul className='mt-3 grid list-disc gap-2 pl-5 leading-relaxed marker:text-signal'>
            {lesson.objectives.map((objective) => (
              <li key={objective.id} className='pl-1 text-pretty'>
                <RichText
                  text={objective.text[locale]}
                  terms={lesson.terms}
                  sources={sources}
                  locale={locale}
                />
              </li>
            ))}
          </ul>
          {course.blueprint && tasks.length > 0 ? (
            <div className='mt-6 text-sm leading-relaxed'>
              <p className='font-semibold'>{course.blueprint.title[locale]}</p>
              <ul className='mt-1 grid gap-1'>
                {tasks.map((task) => (
                  <li key={task.id} className='text-pretty'>
                    <span className='mr-2 font-mono'>{task.id}</span>
                    {task.text[locale]}
                  </li>
                ))}
              </ul>
              <Link
                href={`${localePath(modulePath(course.id, unit.id), locale)}#tasks-title`}
                className={cn('inline-flex min-h-11 items-center', TEXT_LINK)}
              >
                {COURSE_TEXT.tasks[locale]}
              </Link>
            </div>
          ) : null}
        </section>
      </div>
    </header>
  )
}
