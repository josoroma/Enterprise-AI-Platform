import { ReviewFindingsMark } from '@/components/labs/review-findings-mark'
import type { Locale } from '@/lib/i18n/types'
import { LEGEND } from '@/lib/labs/review-findings/constants'

type ReviewFindingsLegendProps = { locale: Locale }

/** What each mark means, drawn as it is in the week. */
export const ReviewFindingsLegend = ({ locale }: ReviewFindingsLegendProps) => (
  <ul className='flex flex-wrap gap-x-4 gap-y-1 text-[0.8125rem] leading-snug text-muted-foreground'>
    {LEGEND.map(({ id, marks, label }) => (
      <li key={id} className='flex items-center gap-1.5'>
        <svg
          aria-hidden
          viewBox={`0 0 ${marks.length * 18} 18`}
          className='h-4.5 shrink-0'
        >
          {marks.map(({ kind, status }, index) => (
            <g key={kind} transform={`translate(${9 + index * 16} 9)`}>
              <ReviewFindingsMark kind={kind} status={status} />
            </g>
          ))}
        </svg>
        {label[locale]}
      </li>
    ))}
  </ul>
)
