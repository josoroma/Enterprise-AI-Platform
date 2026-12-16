import { cn } from '@/lib/design/cn'
import { SIZE, SMALL_TEXT } from '@/lib/labs/review-passes/constants'
import type { BadgeView } from '@/lib/labs/review-passes/types'

type ReviewPassesBadgeProps = Omit<BadgeView, 'key' | 'number'> & {
  number: number | null
}

/** A problem: filled once it is found, and a dashed outline while it is not. */
export const ReviewPassesBadge = ({
  number,
  isFound,
  x,
  y,
  at,
}: ReviewPassesBadgeProps) => (
  <g
    className={cn(
      'origin-center [transform-box:fill-box]',
      at !== null && 'animate-pop',
    )}
    style={at === null ? undefined : { animationDelay: `${at}s` }}
  >
    <circle
      cx={x}
      cy={y}
      r={SIZE.badge.radius}
      strokeWidth={1.75}
      strokeDasharray={isFound ? undefined : '3 2.4'}
      className={
        isFound ? 'fill-success stroke-success' : 'fill-card stroke-destructive'
      }
    />
    {number === null ? null : (
      <text
        x={x}
        y={y}
        textAnchor='middle'
        dominantBaseline='central'
        className={cn(
          'text-[12.5px] font-semibold',
          SMALL_TEXT,
          isFound ? 'fill-card' : 'fill-destructive',
        )}
      >
        {number}
      </text>
    )}
  </g>
)
