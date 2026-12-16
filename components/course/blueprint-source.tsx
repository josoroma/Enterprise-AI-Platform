import { ExternalLink } from '@/components/layout/external-link'
import type { Course } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import { blueprintSource } from '@/lib/course/utils'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { SITE_TEXT } from '@/lib/site/constants'

type BlueprintSourceProps = {
  course: Course
  /** An area with a page of its own, to link there. */
  areaId?: string
  locale: Locale
}

/**
 * Where the weights and tasks on this page come from, and when we read it. The
 * links are 44px high and stay 8px apart, also when they wrap onto two lines.
 */
export const BlueprintSource = ({
  course,
  areaId,
  locale,
}: BlueprintSourceProps) => {
  const { blueprint } = course
  const source = blueprintSource(course, areaId)
  const history = course.sources.find(
    (item) => item.id === blueprint?.versionSource,
  )
  const version = `${COURSE_TEXT.version[locale]} ${blueprint?.version}`
  return blueprint && source ? (
    <span className='flex flex-wrap items-baseline gap-x-2'>
      <span>
        {COURSE_TEXT.source[locale]}:{' '}
        <ExternalLink
          href={source.url}
          locale={locale}
          className='my-1 inline-block max-w-full py-2.75'
        >
          {blueprint.title[locale]}
        </ExternalLink>
        ,
      </span>{' '}
      <span>
        {history ? (
          <ExternalLink
            href={history.url}
            locale={locale}
            className='my-1 inline-block max-w-full py-2.75'
          >
            {version}
          </ExternalLink>
        ) : (
          version
        )}
        .
      </span>{' '}
      <span>
        {fillText(SITE_TEXT.accessed[locale], {
          day: formatDay(source.accessed, locale),
        })}
      </span>
    </span>
  ) : null
}
