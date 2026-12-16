import { ReviewPassesBadge } from '@/components/labs/review-passes-badge'
import type { Locale } from '@/lib/i18n/types'
import { REVIEW_PASSES_TEXT } from '@/lib/labs/review-passes/constants'

type ReviewPassesLegendProps = { locale: Locale }

/** The marks of the drawing. Its own text says the same to a screen reader. */
export const ReviewPassesLegend = ({ locale }: ReviewPassesLegendProps) => (
  <ul
    aria-hidden
    className='flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted-foreground'
  >
    {[
      {
        key: 'pass' as const,
        mark: (
          <rect
            x={5}
            y={1}
            width={10}
            height={18}
            rx={5}
            className='fill-signal/15 stroke-signal'
          />
        ),
      },
      {
        key: 'close' as const,
        mark: (
          <>
            <rect
              x={1}
              y={2}
              width={18}
              height={16}
              rx={4}
              className='fill-signal/20 stroke-signal'
            />
            <path
              d='M5 7.5h10M5 12.5h10'
              strokeWidth={3}
              className='stroke-signal'
            />
          </>
        ),
      },
      {
        key: 'skimmed' as const,
        mark: (
          <>
            <rect
              x={1}
              y={2}
              width={18}
              height={16}
              rx={4}
              className='fill-card stroke-foreground/20'
            />
            <path
              d='M5 7.5h10M5 12.5h10'
              strokeWidth={2}
              className='stroke-foreground/25'
            />
          </>
        ),
      },
      {
        key: 'foundMark' as const,
        mark: (
          <ReviewPassesBadge number={null} isFound x={10} y={10} at={null} />
        ),
      },
      {
        key: 'missedMark' as const,
        mark: (
          <ReviewPassesBadge
            number={null}
            isFound={false}
            x={10}
            y={10}
            at={null}
          />
        ),
      },
    ].map(({ key, mark }) => (
      <li key={key} className='flex items-center gap-1.5'>
        <svg viewBox='0 0 20 20' className='size-5 shrink-0'>
          {mark}
        </svg>
        {REVIEW_PASSES_TEXT[key][locale]}
      </li>
    ))}
  </ul>
)
