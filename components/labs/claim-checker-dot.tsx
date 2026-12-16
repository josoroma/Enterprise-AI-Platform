import { cn } from '@/lib/design/cn'
import { DOT_LOOKS } from '@/lib/labs/claim-checker/constants'
import type { ClaimStatus } from '@/lib/labs/claim-checker/types'

type ClaimCheckerDotProps = {
  number: number
  status: ClaimStatus
  /** The claim, for the thread that leaves from here. */
  id?: string
  isCurrent?: boolean
}

/** The number of a claim. It looks the same beside the question. */
export const ClaimCheckerDot = ({
  number,
  status,
  id,
  isCurrent = false,
}: ClaimCheckerDotProps) => (
  <span
    aria-hidden
    data-port={id ? 'claim' : undefined}
    data-id={id}
    className={cn(
      'grid size-7 shrink-0 place-items-center rounded-full border font-mono text-sm font-medium tabular-nums transition-colors duration-300 @max-[13rem]:size-5.5 @max-[13rem]:text-xs',
      DOT_LOOKS[status === 'corrected' ? 'supported' : status],
      isCurrent && 'outline-2 outline-offset-2 outline-signal',
    )}
  >
    {number}
  </span>
)
