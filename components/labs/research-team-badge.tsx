import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/research-team/constants'

type ResearchTeamBadgeProps = {
  x: number
  y: number
  radius: number
  text: string
  /** Filled for what is moving or chosen, open for the rest. */
  isFilled?: boolean
}

/** A subagent's letter on a disk. */
export const ResearchTeamBadge = ({
  x,
  y,
  radius,
  text,
  isFilled = false,
}: ResearchTeamBadgeProps) => (
  <g transform={`translate(${x} ${y})`}>
    <circle
      r={radius}
      strokeWidth={1.5}
      className={
        isFilled ? 'fill-signal stroke-card' : 'fill-card stroke-signal'
      }
    />
    <text
      textAnchor='middle'
      dy='0.36em'
      fontSize={radius * 1.42}
      className={cn(
        'font-mono font-semibold',
        isFilled ? 'fill-background' : 'fill-foreground',
        SMALL_TEXT,
      )}
    >
      {text}
    </text>
  </g>
)
