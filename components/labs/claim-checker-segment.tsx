import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Segment } from '@/lib/labs/claim-checker/types'

type ClaimCheckerSegmentProps = {
  segment: Segment
  y: number
  height: number
  transition: Transition
}

/** The part of a claim in a score. It slides there when its place changes. */
export const ClaimCheckerSegment = ({
  segment: { x, width, isCounted },
  y,
  height,
  transition,
}: ClaimCheckerSegmentProps) => (
  <motion.rect
    initial={false}
    animate={{
      x: x + 1,
      width: Math.max(width - 2, 0),
      opacity: width > 0 ? 1 : 0,
    }}
    transition={transition}
    y={y + 1}
    height={height - 2}
    rx={6}
    className={cn(
      'transition-colors duration-300',
      isCounted
        ? 'fill-signal stroke-signal'
        : 'fill-card stroke-foreground/60 [stroke-dasharray:4_3]',
    )}
  />
)
