import { cn } from '@/lib/design/cn'
import {
  COMES_IN,
  ON_ARRIVAL,
  SHEETS,
  STATUS_STROKES,
} from '@/lib/labs/command-run/constants'
import type { Outcome, Status } from '@/lib/labs/command-run/types'

type CommandRunSheetProps = { status: Status; how: Outcome['how'] }

/** What the script receives: sentences, JSON with sentences inside, or fields. */
export const CommandRunSheet = ({ status, how }: CommandRunSheetProps) => {
  const kind =
    how === 'text' || how === 'asked' || how === 'envelope' ? how : 'fields'
  return (
    <>
      <rect
        x={-17}
        y={-19}
        width={34}
        height={38}
        rx={5}
        strokeWidth={2}
        className={cn(
          'fill-card transition-colors',
          ON_ARRIVAL,
          STATUS_STROKES[status],
        )}
      />
      {status === 'ahead' ? null : (
        <g key={kind} className={cn('fill-none stroke-foreground', COMES_IN)}>
          <path
            d={SHEETS[kind].lines}
            strokeWidth={2}
            strokeLinecap='round'
            className='stroke-foreground/60'
          />
          <path
            d={SHEETS[kind].shape}
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
          />
        </g>
      )}
    </>
  )
}
