import { ClaimCheckerBar } from '@/components/labs/claim-checker-bar'
import type { ScoreView } from '@/lib/labs/claim-checker/types'

type ClaimCheckerScoreProps = { score: ScoreView; isStill: boolean }

/** One score: its name, its number, whether it passes, and its bar. */
export const ClaimCheckerScore = ({
  score: { label, value, status, isPassing, narrow, wide },
  isStill,
}: ClaimCheckerScoreProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-0.5 @xl:grid-cols-[27.5%_minmax(0,1fr)] @xl:items-center @xl:gap-0'>
    <div className='flex flex-wrap items-baseline justify-between gap-x-3 text-sm @xl:block @xl:text-base @xl:leading-snug'>
      <p className='font-medium'>{label}</p>
      <p>
        <span className='font-mono font-medium'>{value}</span>{' '}
        <span className={isPassing ? 'text-success' : 'text-destructive'}>
          {status}
        </span>
      </p>
    </div>
    <ClaimCheckerBar
      drawing={narrow}
      isEmpty={!value}
      isStill={isStill}
      className='@xl:hidden'
    />
    <ClaimCheckerBar
      drawing={wide}
      isEmpty={!value}
      isStill={isStill}
      className='hidden @xl:block'
    />
  </div>
)
