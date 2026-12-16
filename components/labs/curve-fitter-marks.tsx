import { motion, type Transition } from 'motion/react'

import { DOT_RADIUS } from '@/lib/labs/curve-fitter/constants'
import type { Frame, Mark } from '@/lib/labs/curve-fitter/types'

type CurveFitterMarksProps = {
  kind: 'known' | 'fresh'
  marks: Mark[]
  frame: Frame
  arrival: Transition
}

/**
 * Each point starts on the curve, where the curve said it would be, and goes
 * to where it was.
 */
export const CurveFitterMarks = ({
  kind,
  marks,
  frame: {
    box: { height },
  },
  arrival,
}: CurveFitterMarksProps) =>
  marks.map(({ x, y, onCurve }) => (
    <motion.circle
      key={x}
      cx={x}
      r={DOT_RADIUS}
      initial={
        kind === 'known'
          ? false
          : { cy: Math.min(height, Math.max(0, onCurve)), opacity: 0 }
      }
      animate={{ cy: y, opacity: 1 }}
      transition={arrival}
      className={
        // A thin ring, so the curve still reads as one line through the points.
        kind === 'known'
          ? 'fill-foreground stroke-card stroke-1'
          : 'fill-card stroke-foreground stroke-2'
      }
    />
  ))
