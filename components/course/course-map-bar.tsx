import { COURSE_TEXT } from '@/lib/course/constants'
import type { MapArea } from '@/lib/course/types'
import { areaColumns } from '@/lib/course/utils'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'

type CourseMapBarProps = { areas: MapArea[]; locale: Locale }

/**
 * One bar split by what each area weighs. The modules line up below it. The
 * transparent outline is what a contrast theme draws in place of the fill.
 */
export const CourseMapBar = ({ areas, locale }: CourseMapBarProps) => (
  <div
    role='img'
    aria-label={`${COURSE_TEXT.weights[locale]}: ${areas
      .map(
        (area) => `${area.title[locale]}, ${formatPercent(area.weight / 100)}`,
      )
      .join('; ')}`}
    className='grid gap-x-1 gap-y-3'
    style={{ gridTemplateColumns: areaColumns(areas) }}
  >
    {areas.map((area) => (
      <div
        key={area.id}
        className='flex h-20 flex-col justify-between rounded-md bg-signal px-1.5 py-2 text-background outline-1 outline-transparent first:rounded-l-2xl last-of-type:rounded-r-2xl sm:h-28 sm:p-4'
      >
        <span className='text-xs font-medium sm:text-sm'>
          <span className='hidden lg:inline'>
            {COURSE_TEXT.module[locale]}{' '}
          </span>
          {area.modules.join(', ')}
        </span>
        <span className='text-sm font-semibold tabular-nums sm:text-3xl sm:tracking-tight'>
          {formatPercent(area.weight / 100)}
        </span>
      </div>
    ))}
    {areas.map((area) => (
      <p
        key={area.id}
        className='hidden pr-3 text-sm leading-snug text-pretty text-muted-foreground lg:block'
      >
        {area.title[locale]}
      </p>
    ))}
  </div>
)
