import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/agent-loop/constants'
import { placeBeads } from '@/lib/labs/agent-loop/track'
import type { LoopDrawing, Track } from '@/lib/labs/agent-loop/types'

type AgentLoopCountProps = { track: Track; count: LoopDrawing['count'] }

/** The laps it may take, one bead each. The used ones are full. */
export const AgentLoopCount = ({
  track,
  count: { text, used, max },
}: AgentLoopCountProps) => (
  <g>
    <text
      x={track.count.x}
      y={track.count.y}
      textAnchor='middle'
      fontSize={track.count.fontSize}
      className={cn('fill-foreground font-semibold', SMALL_TEXT)}
    >
      {text}
    </text>
    {placeBeads(track, max).map((x, index) => (
      <circle
        key={index}
        cx={x}
        cy={track.count.beadsY}
        r={track.count.bead}
        strokeWidth={1.5}
        className={cn(
          'transition-colors',
          index < used
            ? 'fill-signal stroke-signal'
            : 'fill-card stroke-foreground/60',
        )}
      />
    ))}
  </g>
)
