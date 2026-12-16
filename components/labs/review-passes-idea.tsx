import { cn } from '@/lib/design/cn'
import { GLYPHS } from '@/lib/labs/review-passes/constants'
import type { Moment } from '@/lib/labs/review-passes/types'

type ReviewPassesIdeaProps = { x: number; y: number; at: Moment }

/** The idea the reviewer brought with it, next to the file it hides. */
export const ReviewPassesIdea = ({ x, y, at }: ReviewPassesIdeaProps) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d={GLYPHS.idea}
      strokeWidth={1.6}
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn(
        'origin-center fill-none stroke-destructive [transform-box:fill-box]',
        at !== null && 'animate-pop',
      )}
      style={at === null ? undefined : { animationDelay: `${at}s` }}
    />
  </g>
)
