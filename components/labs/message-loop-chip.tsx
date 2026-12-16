import { cn } from '@/lib/design/cn'
import { CHIP } from '@/lib/labs/message-loop/scene'

type MessageLoopChipProps = {
  x: number
  y: number
  number: number
  /** A call is filled, its result is an outline, and a missing one is dashed. */
  kind: 'call' | 'result' | 'missing'
}

/** The id that ties a call to its result. */
export const MessageLoopChip = ({
  x,
  y,
  number,
  kind,
}: MessageLoopChipProps) => (
  <g transform={`translate(${x} ${y})`}>
    <rect
      width={CHIP}
      height={CHIP}
      rx={5}
      strokeWidth={1.5}
      className={cn(
        kind === 'call' && 'fill-signal stroke-signal',
        kind === 'result' && 'fill-card stroke-signal',
        kind === 'missing' &&
          'fill-card stroke-destructive [stroke-dasharray:3_2.5]',
      )}
    />
    <text
      x={CHIP / 2}
      y={CHIP / 2 + 4.25}
      textAnchor='middle'
      fontSize={12}
      className={cn(
        'font-mono font-medium',
        kind === 'call' ? 'fill-background' : 'fill-foreground',
      )}
    >
      {number}
    </text>
  </g>
)
