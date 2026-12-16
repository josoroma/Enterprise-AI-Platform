import Link from 'next/link'

import { LearningLinks } from '@/components/course/learning-links'
import { LessonList } from '@/components/course/lesson-list'
import { ModuleTasks } from '@/components/course/module-tasks'
import { PageContainer } from '@/components/layout/page-container'
import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { coursePath, moduleRefs } from '@/lib/catalog/utils'
import type { Course, Module } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import { moduleTasks } from '@/lib/course/utils'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type ModuleViewProps = { course: Course; module: Module; locale: Locale }

export const ModuleView = ({
  course,
  module: unit,
  locale,
}: ModuleViewProps) => {
  const ref = moduleRefs(course).find((item) => item.moduleId === unit.id)
  const area = course.blueprint?.areas.find((item) => item.id === unit.area)
  const tasks = moduleTasks(course, unit)
  return (
    <PageContainer className='pt-8 sm:pt-12'>
      <Link
        href={localePath(coursePath(course.id), locale)}
        className='-ml-3 inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-medium text-signal hover:bg-accent hover:text-foreground'
      >
        <ArrowLeftIcon className='size-4' />
        {course.title[locale]}
      </Link>
      <h1 className='mt-6 max-w-[20ch] text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {unit.title[locale]}
      </h1>
      <p className='mt-6 max-w-[62ch] text-lg leading-relaxed text-pretty sm:text-xl sm:leading-relaxed'>
        {unit.summary[locale]}
      </p>
      {area ? (
        <p className='mt-6 text-muted-foreground'>
          {COURSE_TEXT.weight[locale]}:{' '}
          <span className='font-semibold text-foreground tabular-nums'>
            {formatPercent(area.weight / 100)}
          </span>
          , {area.title[locale]}
        </p>
      ) : null}
      <div className='mt-14 grid grid-cols-1 items-start gap-x-16 gap-y-14 lg:grid-cols-[1.35fr_1fr]'>
        <section aria-labelledby='lessons-title'>
          <h2
            id='lessons-title'
            className='border-b pb-4 text-xl font-semibold tracking-tight'
          >
            {COURSE_TEXT.lessons[locale]}
          </h2>
          <LessonList lessons={ref?.lessons ?? []} locale={locale} />
        </section>
        {tasks.length > 0 ? (
          <ModuleTasks
            course={course}
            areaId={unit.area}
            tasks={tasks}
            locale={locale}
          />
        ) : null}
      </div>
      {unit.keepLearning.length > 0 ? (
        <LearningLinks links={unit.keepLearning} locale={locale} />
      ) : null}
    </PageContainer>
  )
}
