import { EXAM_TEXT } from '@/lib/exam/constants'
import type { AreaGrade } from '@/lib/exam/types'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { share } from '@/lib/progress/utils'

type AreaResultProps = {
  area: AreaGrade
  /** The same area in the attempt before. */
  previous?: { right: number; total: number }
  locale: Locale
}

/** One area of the result, short enough to compare them all on one screen. */
export const AreaResult = ({ area, previous, locale }: AreaResultProps) => {
  const percent = formatPercent(share(area))
  return (
    <li className='border-t py-4'>
      <div className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 font-semibold'>
        <p className='flex-[1_1_8rem] leading-snug text-pretty'>{area.title}</p>
        <p className='tabular-nums'>
          {fillText(EXAM_TEXT.areaScore[locale], {
            right: area.right,
            total: area.total,
            percent,
          })}
        </p>
      </div>
      <div
        aria-hidden
        className='mt-2 h-3 overflow-hidden rounded-full border border-transparent bg-foreground/15'
      >
        <div
          style={{ width: percent }}
          className='h-full rounded-full bg-signal forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none'
        />
      </div>
      {area.lowest || previous ? (
        <div className='mt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm'>
          {area.lowest ? (
            <p className='rounded-full border-2 border-foreground px-3 py-0.5 font-semibold'>
              {EXAM_TEXT.lowest[locale]}
            </p>
          ) : null}
          {previous ? (
            <p className='text-muted-foreground tabular-nums'>
              {fillText(EXAM_TEXT.previousScore[locale], {
                right: previous.right,
                total: previous.total,
                percent: formatPercent(share(previous)),
              })}
            </p>
          ) : null}
        </div>
      ) : null}
    </li>
  )
}
