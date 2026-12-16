import styles from '@/components/labs/review-passes-drawing.module.css'
import { cn } from '@/lib/design/cn'
import { GLYPHS, SIZE } from '@/lib/labs/review-passes/constants'
import type { LinkView } from '@/lib/labs/review-passes/types'

type ReviewPassesLinkProps = Omit<LinkView, 'key'>

/** What joins two files: a problem between them, or two opposite answers. */
export const ReviewPassesLink = ({
  d,
  isFound,
  clash,
  at,
}: ReviewPassesLinkProps) => (
  <g
    className={cn(
      'fill-none',
      isFound ? 'stroke-success' : 'stroke-destructive',
      at !== null && styles.lights,
    )}
    style={at === null ? undefined : { animationDelay: `${at}s` }}
  >
    <path d={d} strokeWidth={2} strokeDasharray={isFound ? undefined : '3 3'} />
    {clash ? (
      <g transform={`translate(${clash.x} ${clash.y})`}>
        <circle r={SIZE.badge.radius} className='fill-card' strokeWidth={1.5} />
        <path d={GLYPHS.clash} strokeWidth={1.75} strokeLinecap='round' />
      </g>
    ) : null}
  </g>
)
