import type { Locale } from '@/lib/i18n/types'
import { BATCH_PLANNER_TEXT } from '@/lib/labs/batch-planner/constants'

type BatchPlannerLegendProps = { locale: Locale }

/** What each mark of the drawing is, next to the mark itself. */
export const BatchPlannerLegend = ({ locale }: BatchPlannerLegendProps) => (
  <ul className='mt-3 flex flex-wrap gap-x-5 gap-y-1 px-2 text-sm text-muted-foreground sm:px-0'>
    {[
      {
        text: BATCH_PLANNER_TEXT.legendLeave,
        mark: <path d='M5 4h10l-5 8z' className='fill-foreground' />,
      },
      {
        text: BATCH_PLANNER_TEXT.legendWait,
        mark: <path d='M0 6h20v4H0z' className='fill-signal' />,
      },
      {
        text: BATCH_PLANNER_TEXT.legendBatch,
        mark: <path d='M0 2h20v12H0z' className='fill-signal' />,
      },
      {
        text: BATCH_PLANNER_TEXT.legendDue,
        mark: (
          <path
            d='M6 15V2h9l-3 4 3 4H6'
            strokeWidth={1.75}
            strokeLinejoin='round'
            className='fill-foreground stroke-foreground'
          />
        ),
      },
    ].map(({ text, mark }) => (
      <li key={text.en} className='flex items-center gap-1.5'>
        <svg aria-hidden viewBox='0 0 20 16' className='h-4 w-5 shrink-0'>
          {mark}
        </svg>
        {text[locale]}
      </li>
    ))}
  </ul>
)
