import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { BarDrawing } from '@/lib/labs/claim-checker/types'

type ClaimCheckerTallyProps = {
  segment: BarDrawing['segments'][number]
  y: number
  transition: Transition
}

/** The number of a claim in a score, with an edge that parts what is below. */
export const ClaimCheckerTally = ({
  segment: { number, numberX, width, isCounted },
  y,
  transition,
}: ClaimCheckerTallyProps) => (
  <motion.g
    initial={false}
    animate={{ x: numberX, opacity: width > 0 ? 1 : 0 }}
    transition={transition}
  >
    <text
      y={y}
      dy='0.35em'
      textAnchor='middle'
      strokeLinejoin='round'
      paintOrder='stroke'
      className={cn(
        'stroke-[7] font-mono font-medium transition-colors duration-300',
        isCounted
          ? 'fill-background stroke-signal'
          : 'fill-foreground stroke-card',
      )}
    >
      {number}
    </text>
  </motion.g>
)
