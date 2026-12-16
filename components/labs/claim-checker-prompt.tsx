import { ClaimCheckerDot } from '@/components/labs/claim-checker-dot'
import { ClaimCheckerVerdicts } from '@/components/labs/claim-checker-verdicts'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { CLAIM_CHECKER_TEXT } from '@/lib/labs/claim-checker/constants'
import type { Edit, PromptView, Verdict } from '@/lib/labs/claim-checker/types'

type ClaimCheckerPromptProps = PromptView & {
  locale: Locale
  onVerdictChange: (verdict: Verdict) => void
  onEditChange: (edit: Edit) => void
  onNext: () => void
}

/**
 * What is asked of the claim on screen, and the buttons that answer. With
 * scores, a wide lab puts them side by side: the less room they take, the
 * easier it is to see the bars and the claims at once.
 */
export const ClaimCheckerPrompt = ({
  locale,
  number,
  status,
  text,
  isOpen,
  verdict,
  edit,
  next,
  isSettled,
  onVerdictChange,
  onEditChange,
  onNext,
}: ClaimCheckerPromptProps) => (
  <div
    className={cn(
      'grid grid-cols-[minmax(0,1fr)] gap-3',
      !isOpen && !isSettled && '@xl:flex @xl:items-center @xl:gap-5',
    )}
  >
    <p
      data-prompt
      tabIndex={-1}
      className={cn(
        'flex items-start gap-3 rounded-md leading-7 font-medium',
        // The same width for every text, so the choices do not move.
        edit && '@xl:w-66',
      )}
    >
      <ClaimCheckerDot number={number} status={status} />
      <span className='min-w-0 flex-1 text-pretty'>
        <span className='sr-only'>
          {fillText(CLAIM_CHECKER_TEXT.claim[locale], { n: number })}.{' '}
        </span>
        {text}
      </span>
    </p>
    {isOpen ? (
      <ClaimCheckerVerdicts
        locale={locale}
        label={text}
        value={verdict}
        onChange={onVerdictChange}
      />
    ) : null}
    {edit ? (
      <SegmentedControl
        isBar
        label={edit.label}
        value={edit.value}
        options={edit.options}
        onValueChange={onEditChange}
      />
    ) : null}
    {next ? (
      <div
        // As tall as the answers, so the board below does not jump.
        className={cn(
          isSettled && '@max-xl:min-h-[4.5625rem] @max-[17rem]:min-h-37',
        )}
      >
        <Button
          variant={next.isMain ? 'primary' : 'secondary'}
          onClick={onNext}
        >
          {next.label}
        </Button>
      </div>
    ) : null}
  </div>
)
