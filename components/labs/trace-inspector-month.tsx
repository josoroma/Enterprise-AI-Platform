import { TraceInspectorBracket } from '@/components/labs/trace-inspector-bracket'
import { TraceInspectorCells } from '@/components/labs/trace-inspector-cells'
import type { Locale } from '@/lib/i18n/types'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'
import type {
  MonthView,
  Timing,
  TraceInspectorView,
} from '@/lib/labs/trace-inspector/types'

type TraceInspectorMonthProps = Pick<TraceInspectorView, 'monthRef'> & {
  locale: Locale
  month: MonthView
  fill: Timing['fill']
}

/** Every conversation of the month, and what the ones left over cost. */
export const TraceInspectorMonth = ({
  locale,
  month: { finish, rest, cells, bracket, picture },
  fill,
  monthRef,
}: TraceInspectorMonthProps) => (
  <div
    ref={monthRef}
    className='grid scroll-mb-4 grid-cols-[minmax(0,1fr)] gap-1.5 px-2 pt-2 sm:px-0'
  >
    <dl className='flex flex-wrap justify-between gap-x-3 gap-y-1 text-[0.9375rem] leading-snug @md:text-base'>
      <div>
        <dt className='text-sm text-muted-foreground'>
          {TRACE_INSPECTOR_TEXT.finish[locale]}
        </dt>
        <dd className='font-semibold'>{finish}</dd>
      </div>
      <div>
        <dt className='text-sm text-muted-foreground'>
          {TRACE_INSPECTOR_TEXT.rest[locale]}
        </dt>
        <dd className='font-semibold'>{rest}</dd>
      </div>
    </dl>
    {/* The bracket has its room from the start, so nothing moves below it. */}
    <div
      role='img'
      aria-label={picture}
      className='grid min-h-15 grid-cols-[minmax(0,1fr)] content-start gap-0.5'
    >
      <TraceInspectorCells cells={cells} fill={fill} />
      {bracket ? <TraceInspectorBracket bracket={bracket} fill={fill} /> : null}
    </div>
  </div>
)
