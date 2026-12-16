import type { Locale } from '@/lib/i18n/types'
import { CONFIDENCE_REVIEW_TEXT } from '@/lib/labs/confidence-review/constants'

type ConfidenceReviewKeyProps = { locale: Locale }

/** What a dot and a cross are. */
export const ConfidenceReviewKey = ({ locale }: ConfidenceReviewKeyProps) => (
  <ul className='flex flex-wrap gap-x-5 gap-y-1 text-sm'>
    {(
      [
        ['right', 'M6 6h0', 'stroke-signal', 6],
        ['wrong', 'm2.5 2.5 7 7m0-7-7 7', 'stroke-destructive', 2],
      ] as const
    ).map(([id, d, color, width]) => (
      <li key={id} className='flex items-center gap-1.5'>
        <svg aria-hidden viewBox='0 0 12 12' className='size-3'>
          <path
            d={d}
            strokeWidth={width}
            strokeLinecap='round'
            className={color}
          />
        </svg>
        {CONFIDENCE_REVIEW_TEXT[id][locale]}
      </li>
    ))}
  </ul>
)
