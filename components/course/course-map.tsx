import { BlueprintSource } from '@/components/course/blueprint-source'
import { CourseDoneCount } from '@/components/course/course-done-count'
import { CourseMapBar } from '@/components/course/course-map-bar'
import { CourseMapModule } from '@/components/course/course-map-module'
import { readyLessons } from '@/lib/catalog/utils'
import type { Course } from '@/lib/content/schema'
import { COURSE_MAP_ID, COURSE_TEXT } from '@/lib/course/constants'
import { courseMap } from '@/lib/course/utils'
import type { Locale } from '@/lib/i18n/types'

type CourseMapProps = { course: Course; locale: Locale }

/** Every module and lesson, in order, under the weights when there are any. */
export const CourseMap = ({ course, locale }: CourseMapProps) => {
  const { areas, modules } = courseMap(course)
  const lessonIds = readyLessons(modules).map((lesson) => lesson.lessonId)
  return (
    <section id={COURSE_MAP_ID} aria-labelledby={`${COURSE_MAP_ID}-title`}>
      <div className='flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2'>
        <h2
          id={`${COURSE_MAP_ID}-title`}
          className='text-3xl font-semibold tracking-tight'
        >
          {COURSE_TEXT.map[locale]}
        </h2>
        {lessonIds.length > 0 ? (
          <CourseDoneCount
            courseId={course.id}
            lessonIds={lessonIds}
            locale={locale}
          />
        ) : null}
      </div>
      {course.blueprint ? (
        <div className='mt-8'>
          <CourseMapBar areas={areas} locale={locale} />
          <p className='mt-4 text-sm leading-relaxed text-muted-foreground'>
            {COURSE_TEXT.barLegend[locale]}{' '}
            <BlueprintSource course={course} locale={locale} />
          </p>
        </div>
      ) : null}
      <ol className='mt-12'>
        {modules.map((unit) => (
          <CourseMapModule
            key={unit.moduleId}
            areas={areas}
            unit={unit}
            locale={locale}
          />
        ))}
      </ol>
    </section>
  )
}
