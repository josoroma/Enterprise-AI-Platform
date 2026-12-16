import Link from 'next/link'

import { LessonList } from '@/components/course/lesson-list'
import { COURSE_TEXT } from '@/lib/course/constants'
import type { MapArea, MapModule } from '@/lib/course/types'
import { areaColumns } from '@/lib/course/utils'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'

type CourseMapModuleProps = {
  areas: MapArea[]
  unit: MapModule
  locale: Locale
}

/** A module and its lessons, under the mark of its part of the bar. */
export const CourseMapModule = ({
  areas,
  unit,
  locale,
}: CourseMapModuleProps) => (
  <li className='relative border-t pt-8 pb-12'>
    {unit.column === null ? null : (
      <div
        aria-hidden
        className='absolute inset-x-0 -top-px grid gap-x-1'
        style={{ gridTemplateColumns: areaColumns(areas) }}
      >
        <span
          className='h-1.5 rounded-b-full border border-transparent bg-signal'
          style={{ gridColumn: unit.column }}
        />
      </div>
    )}
    <div className='grid grid-cols-1 gap-x-[min(3rem,5vw)] gap-y-5 lg:grid-cols-12'>
      <div className='lg:col-span-5'>
        <p className='text-sm text-muted-foreground'>
          {COURSE_TEXT.module[locale]} {unit.number}
          {areas.length === 0 ? null : (
            <>
              <span aria-hidden> · </span>
              <span className='sr-only'>. </span>
              {unit.weight === null
                ? COURSE_TEXT.noWeight[locale]
                : `${COURSE_TEXT.weight[locale]}: ${formatPercent(unit.weight / 100)}`}
            </>
          )}
        </p>
        <h3 className='mt-2 text-2xl font-semibold tracking-tight text-balance'>
          <Link
            href={localePath(unit.path, locale)}
            className='-my-1.5 inline-block max-w-full rounded-sm py-1.5 decoration-2 underline-offset-4 hover:underline'
          >
            {unit.title[locale]}
          </Link>
        </h3>
        <p className='mt-3 max-w-[46ch] leading-relaxed text-pretty text-muted-foreground'>
          {unit.summary[locale]}
        </p>
      </div>
      <div className='lg:col-span-7 lg:-mt-3'>
        <LessonList lessons={unit.lessons} locale={locale} />
      </div>
    </div>
  </li>
)
