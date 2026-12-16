import { ExternalLink } from '@/components/layout/external-link'
import type { Course } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'

type CourseFactsProps = { course: Course; locale: Locale }

/** What a reader plans around, each fact with the page it comes from. */
export const CourseFacts = ({ course, locale }: CourseFactsProps) => (
  <section aria-labelledby='facts-title'>
    <h2 id='facts-title' className='text-lg font-semibold'>
      {COURSE_TEXT.facts[locale]}
    </h2>
    <dl className='mt-4'>
      {course.facts.map((fact) => {
        const source = course.sources.find((item) => item.id === fact.source)
        return (
          <div
            key={fact.label.en}
            className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-6 gap-y-0.5 border-t py-3'
          >
            <dt className='text-sm text-muted-foreground'>
              {fact.label[locale]}
            </dt>
            <dd className='col-start-1 leading-snug font-medium text-pretty'>
              {fact.value[locale]}
            </dd>
            {source ? (
              <dd className='col-start-2 row-span-2 row-start-1 self-center text-sm'>
                <ExternalLink
                  href={source.url}
                  locale={locale}
                  className='inline-flex min-h-11 items-center'
                >
                  {COURSE_TEXT.source[locale]}
                  <span className='sr-only'>
                    : <span lang={source.lang ?? 'en'}>{source.title}</span>
                  </span>
                </ExternalLink>
              </dd>
            ) : null}
          </div>
        )
      })}
    </dl>
    <p className='border-t pt-3 text-sm text-muted-foreground'>
      {COURSE_TEXT.reviewed[locale]} {formatDay(course.reviewed, locale)}
    </p>
  </section>
)
