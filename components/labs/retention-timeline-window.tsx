import { motion, type Transition } from 'motion/react'

import { RetentionTimelineBadge } from '@/components/labs/retention-timeline-badge'
import { cn } from '@/lib/design/cn'
import type { Frame, Window } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineWindowProps = {
  window: Window
  frame: Frame
  transition: Transition
}

/** A rule as the stretch where its date has to fall, and the date as a puck. */
export const RetentionTimelineWindow = ({
  window: { number, y, x, width, isOpenEnd, badgeX, puckX, isInside, isMet },
  frame: { lane },
  transition,
}: RetentionTimelineWindowProps) => {
  const half = lane.bar / 2
  return (
    <>
      <path
        d={
          isOpenEnd
            ? `M${x + half} ${y - half}H${x + width - half}l${half} ${half}l${-half} ${half}H${x + half}a${half} ${half} 0 0 1 0 ${-lane.bar}z`
            : `M${x + half} ${y - half}H${x + width - half}a${half} ${half} 0 0 1 0 ${lane.bar}H${x + half}a${half} ${half} 0 0 1 0 ${-lane.bar}z`
        }
        className={cn(
          'transition-colors',
          isMet
            ? 'fill-success/20 stroke-success'
            : 'fill-secondary stroke-foreground/50',
        )}
      />
      <g transform={`translate(${badgeX} ${y})`}>
        <RetentionTimelineBadge
          number={number}
          radius={lane.badge}
          isMet={isMet}
        />
      </g>
      <motion.g initial={false} animate={{ x: puckX }} transition={transition}>
        <circle
          cy={y}
          r={lane.puck}
          className={cn(
            'stroke-2',
            isMet ? 'fill-success stroke-success' : 'fill-card stroke-signal',
            isInside && !isMet && '[stroke-dasharray:2_2]',
          )}
        />
      </motion.g>
    </>
  )
}
