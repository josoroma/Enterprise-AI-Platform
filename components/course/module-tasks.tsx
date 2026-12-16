import { BlueprintSource } from '@/components/course/blueprint-source'
import type { Course } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { BlueprintTask } from '@/lib/course/types'
import type { Locale } from '@/lib/i18n/types'

type ModuleTasksProps = {
  course: Course
  /** The area the module covers, when it maps to one. */
  areaId?: string
  tasks: BlueprintTask[]
  locale: Locale
}

/** What the blueprint asks for and this module covers. */
export const ModuleTasks = ({
  course,
  areaId,
  tasks,
  locale,
}: ModuleTasksProps) => (
  <section aria-labelledby='tasks-title'>
    <h2 id='tasks-title' className='text-xl font-semibold tracking-tight'>
      {COURSE_TEXT.tasks[locale]}
    </h2>
    <dl className='mt-4'>
      {tasks.map((task) => (
        <div
          key={task.id}
          className='grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline border-t py-3'
        >
          <dt className='font-mono text-sm text-muted-foreground'>{task.id}</dt>
          <dd className='leading-relaxed text-pretty'>{task.text[locale]}</dd>
        </div>
      ))}
    </dl>
    <p className='border-t pt-3 text-sm leading-relaxed text-muted-foreground'>
      <BlueprintSource course={course} areaId={areaId} locale={locale} />
    </p>
  </section>
)
