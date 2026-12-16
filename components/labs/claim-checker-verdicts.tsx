import { ClaimCheckerGlyph } from '@/components/labs/claim-checker-glyph'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import {
  CLAIM_CHECKER_TEXT,
  VERDICTS,
} from '@/lib/labs/claim-checker/constants'
import type { Verdict } from '@/lib/labs/claim-checker/types'

type ClaimCheckerVerdictsProps = {
  locale: Locale
  label: string
  value: Verdict | null
  onChange: (verdict: Verdict) => void
}

/**
 * Buttons and not a segmented control: with the arrow keys, passing over an
 * answer would give it. The smallest phones show one in each row. With very
 * large text the thread goes back over its label, to leave the words whole.
 */
export const ClaimCheckerVerdicts = ({
  locale,
  label,
  value,
  onChange,
}: ClaimCheckerVerdictsProps) => (
  <div
    role='group'
    aria-label={label}
    className='grid grid-cols-3 gap-2 @max-[17rem]:grid-cols-1 @xl:flex @xl:gap-3'
  >
    {VERDICTS.map((verdict) => (
      <Button
        key={verdict}
        variant='outline'
        aria-pressed={value === verdict}
        className='flex-col gap-1! rounded-2xl! border-foreground/40! px-0.5! leading-tight outline-signal aria-pressed:border-signal! aria-pressed:bg-signal/10 aria-pressed:not-focus-visible:outline-1 @min-[13rem]:@max-[17rem]:flex-row @min-[13rem]:@max-[17rem]:justify-start! @min-[13rem]:@max-[17rem]:gap-2.5! @min-[13rem]:@max-[17rem]:px-4! @min-[13rem]:@max-[17rem]:text-left @xl:flex-row @xl:gap-2.5! @xl:px-4!'
        onClick={() => onChange(verdict)}
      >
        <ClaimCheckerGlyph verdict={verdict} />
        {/* Room for two lines in all three, so their threads line up. */}
        <span className='grid min-h-[2lh] items-center text-balance @max-[17rem]:min-h-0 @xl:min-h-0'>
          {CLAIM_CHECKER_TEXT[verdict][locale]}
        </span>
      </Button>
    ))}
  </div>
)
