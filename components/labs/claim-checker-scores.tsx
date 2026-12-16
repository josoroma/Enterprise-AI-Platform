import { ClaimCheckerScore } from '@/components/labs/claim-checker-score'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Slider } from '@/components/ui/slider'
import type { Locale } from '@/lib/i18n/types'
import {
  CLAIM_CHECKER_TEXT,
  THRESHOLD,
} from '@/lib/labs/claim-checker/constants'
import type { ScoresView } from '@/lib/labs/claim-checker/types'

type ClaimCheckerScoresProps = ScoresView & {
  locale: Locale
  isStill: boolean
  onThresholdChange: (threshold: number) => void
}

/**
 * Whether the answer goes out, the two scores and the line they must reach. The
 * slider starts under 0.50 of the bars and ends under 0.99, so its thumb is
 * always below the line it moves. 0.75rem is the room the thumb has at each end.
 */
export const ClaimCheckerScores = ({
  locale,
  isStill,
  isSent,
  status,
  picture,
  scores,
  goal,
  threshold,
  display,
  onThresholdChange,
}: ClaimCheckerScoresProps) => (
  <div className='grid max-w-[26rem] grid-cols-[minmax(0,1fr)] gap-3 pr-4 pl-2 sm:pr-1.5 sm:pl-0 @xl:max-w-none'>
    <p className='flex items-center gap-1.5 font-semibold'>
      {isSent ? (
        <CheckIcon className='-ml-1 size-6 shrink-0 text-success' />
      ) : (
        <CrossIcon className='-ml-1 size-6 shrink-0 text-destructive' />
      )}
      {status}
    </p>
    <div
      role='img'
      aria-label={picture}
      className='grid grid-cols-[minmax(0,1fr)] gap-2 @xl:gap-1.5'
    >
      {scores.map((score) => (
        <ClaimCheckerScore key={score.id} score={score} isStill={isStill} />
      ))}
    </div>
    {/* With large browser text the slider moves below the key. */}
    <div className='flex flex-wrap items-start gap-x-3 gap-y-2'>
      <p
        aria-hidden
        className='flex items-center gap-2 text-sm whitespace-nowrap @xl:ml-[27.5%]'
      >
        <span className='h-4 border-l-2 border-dotted border-foreground' />
        {goal}
      </p>
      <div className='mr-[calc(1%-0.75rem)] ml-auto w-[calc(49%+1.5rem)] @xl:mr-[calc(0.725%-0.75rem)] @xl:w-[calc(35.525%+1.5rem)]'>
        <Slider
          label={CLAIM_CHECKER_TEXT.threshold[locale]}
          display={display}
          value={threshold}
          min={THRESHOLD.min}
          max={THRESHOLD.max}
          locale={locale}
          onValueChange={onThresholdChange}
        />
      </div>
    </div>
  </div>
)
