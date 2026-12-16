import { CommandRunBubble } from '@/components/labs/command-run-bubble'
import { cn } from '@/lib/design/cn'
import {
  COMES_IN,
  ON_ARRIVAL,
  PAGE_LINES,
  STATUS_STROKES,
} from '@/lib/labs/command-run/constants'
import { placeBubbles } from '@/lib/labs/command-run/drawing'
import type { Outcome, Run, Status } from '@/lib/labs/command-run/types'

type CommandRunPageProps = { status: Status; outcome: Outcome; run: Run }

/** The pull request: lines of the change, with the comments on them. */
export const CommandRunPage = ({
  status,
  outcome,
  run,
}: CommandRunPageProps) => (
  <>
    <rect
      x={-25}
      y={-20}
      width={50}
      height={40}
      rx={5}
      strokeWidth={2}
      className={cn(
        'fill-card transition-colors',
        ON_ARRIVAL,
        STATUS_STROKES[status],
      )}
    />
    {status === 'ahead' ? null : (
      <g key={outcome.how} className={COMES_IN}>
        <path
          d={PAGE_LINES.map((y) => `M-19 ${y}h13`).join('')}
          strokeWidth={2}
          strokeLinecap='round'
          className='stroke-foreground/60'
        />
        {placeBubbles(outcome, run.known).map((kind, index) => (
          <CommandRunBubble
            key={index}
            kind={kind}
            y={PAGE_LINES[index] ?? 0}
          />
        ))}
      </g>
    )}
  </>
)
