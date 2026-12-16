import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { Verdict } from '@/lib/labs/review-findings/types'

type ReviewFindingsVerdictProps = { verdict: Verdict }

/**
 * What the last choice did and why, next to the choices. The reading announces
 * it, so it is hidden from a screen reader here.
 */
export const ReviewFindingsVerdict = ({
  verdict: { isRight, text },
}: ReviewFindingsVerdictProps) => {
  const Icon = isRight ? CheckIcon : CrossIcon
  return (
    <p
      aria-hidden
      className='flex max-w-[68ch] items-start gap-2 leading-relaxed text-pretty'
    >
      <Icon
        key={String(isRight)}
        className={
          isRight
            ? 'mt-1 size-5 shrink-0 animate-pop text-success'
            : 'mt-1 size-5 shrink-0 animate-pop text-destructive'
        }
      />
      <span className='min-w-0'>{text}</span>
    </p>
  )
}
