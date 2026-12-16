import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import type { StepperView } from '@/lib/labs/claim-checker/types'

type ClaimCheckerStepperProps = StepperView & {
  locale: Locale
  onClaimChange: (id: string) => void
}

/**
 * The claim on screen, for a phone. `CaseStepper` would put a green check next
 * to every solved claim, and here half of them are false.
 */
export const ClaimCheckerStepper = ({
  locale,
  count,
  text,
  isAlone,
  back,
  forward,
  onClaimChange,
}: ClaimCheckerStepperProps) => (
  <div
    role='group'
    aria-label={CLAIM_CHECKER_TEXT.claims[locale]}
    className='grid grid-cols-[minmax(0,1fr)] gap-2'
  >
    {isAlone ? null : (
      // With large browser text the buttons move below the count.
      <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
        <p className='min-w-0 flex-1 basis-28 text-sm text-muted-foreground'>
          {count}
        </p>
        <div className='ml-auto flex gap-4'>
          <Button
            variant='outline'
            size='icon'
            aria-label={CLAIM_CHECKER_TEXT.back[locale]}
            disabled={back === null}
            focusableWhenDisabled
            onClick={() => {
              if (back !== null) onClaimChange(back)
            }}
          >
            <ArrowLeftIcon className='size-5' />
          </Button>
          <Button
            variant='outline'
            size='icon'
            aria-label={CLAIM_CHECKER_TEXT.forward[locale]}
            disabled={forward === null}
            focusableWhenDisabled
            onClick={() => {
              if (forward !== null) onClaimChange(forward)
            }}
          >
            <ArrowRightIcon className='size-5' />
          </Button>
        </div>
      </div>
    )}
    {/* Two lines for a short claim too, so the buttons below stay in place. */}
    <p aria-live='polite' className='min-h-[2lh] leading-relaxed text-pretty'>
      {text}
    </p>
  </div>
)
