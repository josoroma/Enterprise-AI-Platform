import { ClaimCheckerDot } from '@/components/labs/claim-checker-dot'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import type { ClaimView } from '@/lib/labs/claim-checker/types'

type ClaimCheckerClaimsProps = {
  locale: Locale
  claims: ClaimView[]
  current: string
  onClaimChange: (id: string) => void
}

/**
 * The answer as a page, where each sentence ends in its number. On a phone the
 * numbers alone stand beside the notes, and the sentence is above them.
 */
export const ClaimCheckerClaims = ({
  locale,
  claims,
  current,
  onClaimChange,
}: ClaimCheckerClaimsProps) => (
  <RadioGroup
    aria-label={CLAIM_CHECKER_TEXT.claims[locale]}
    value={current}
    onValueChange={(next) => {
      if (next !== null) onClaimChange(next)
    }}
    className='flex flex-col items-stretch justify-between gap-2 @xl:justify-start @xl:self-start @xl:rounded-2xl @xl:border @xl:border-foreground/50 @xl:py-2'
  >
    {claims.map(({ id, number, text, status, state }) => (
      <label
        key={id}
        className='relative cursor-pointer touch-manipulation transition-colors has-focus-visible:outline-2 has-focus-visible:outline-signal @max-xl:grid @max-xl:size-11 @max-xl:place-items-center @max-xl:rounded-xl @max-[13rem]:size-[max(1.5rem,44px)] @xl:py-2 @xl:pr-7 @xl:pl-4 @xl:hover:bg-accent @xl:has-data-checked:bg-signal/8'
      >
        <span className='sr-only'>
          <Radio value={id} />
        </span>
        <span className='sr-only @xl:not-sr-only @xl:block @xl:leading-snug @xl:text-pretty'>
          <span
            className={cn(
              'transition-colors',
              status === 'removed' && 'line-through',
            )}
          >
            {text}
          </span>{' '}
          <span className='text-sm @xl:mt-0.5 @xl:block'>{state}</span>
        </span>
        <span className='@xl:absolute @xl:top-1/2 @xl:-right-3.5 @xl:-translate-y-1/2'>
          <ClaimCheckerDot
            id={id}
            number={number}
            status={status}
            isCurrent={id === current}
          />
        </span>
      </label>
    ))}
  </RadioGroup>
)
