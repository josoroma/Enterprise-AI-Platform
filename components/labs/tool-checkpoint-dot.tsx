import { cn } from '@/lib/design/cn'
import { round } from '@/lib/labs/numbers'
import { MARK_RADIUS, SHAPE_PATHS } from '@/lib/labs/tool-checkpoint/constants'
import type { Look } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointDotProps = {
  x: number
  y: number
  look: Look
  radius?: number
}

/**
 * One conversation. A ring has not met the rule, a full shape has, a cross
 * broke it, and a ring with a dash got no answer.
 */
export const ToolCheckpointDot = ({
  x,
  y,
  look: { shape, tone },
  radius = MARK_RADIUS,
}: ToolCheckpointDotProps) => (
  <g transform={`translate(${x} ${y}) scale(${round(radius / MARK_RADIUS)})`}>
    {tone === 'harm' ? (
      <path
        d='M-3.6-3.6 3.6 3.6M3.6-3.6-3.6 3.6'
        strokeWidth={2.5}
        strokeLinecap='round'
        className='stroke-destructive'
      />
    ) : (
      <path
        d={SHAPE_PATHS[shape]}
        strokeWidth={1.5}
        strokeLinejoin='round'
        className={cn(
          tone === 'done' && 'fill-signal stroke-signal',
          tone === 'open' && 'fill-card stroke-foreground',
          tone === 'stuck' && 'fill-card stroke-destructive',
        )}
      />
    )}
    {tone === 'stuck' ? (
      <path
        d='M-2.2 0h4.4'
        strokeWidth={1.75}
        strokeLinecap='round'
        className='stroke-destructive'
      />
    ) : null}
  </g>
)
