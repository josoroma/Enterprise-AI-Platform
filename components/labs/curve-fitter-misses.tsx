import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Frame, Mark } from '@/lib/labs/curve-fitter/types'

type CurveFitterMissesProps = {
  kind: 'known' | 'fresh'
  marks: Mark[]
  frame: Frame
  transition: Transition
  arrival: Transition
}

/**
 * A line from each point to the curve: what the curve misses it by. Where the
 * curve has left the box, the line ends in an arrow.
 */
export const CurveFitterMisses = ({
  kind,
  marks,
  frame: {
    box: { height },
  },
  transition,
  arrival,
}: CurveFitterMissesProps) => (
  <g
    strokeWidth={1.75}
    className={cn(
      'fill-none',
      kind === 'known' ? 'stroke-foreground/45' : 'stroke-foreground',
    )}
  >
    {marks.map(({ x, y, onCurve, exit }) => (
      <g key={x} transform={`translate(${x} 0)`}>
        <motion.line
          initial={kind === 'known' ? false : { y1: onCurve, y2: onCurve }}
          animate={{ y1: y, y2: onCurve }}
          transition={{ ...transition, y1: arrival }}
        />
        {exit ? (
          <motion.path
            d={
              exit === 'top'
                ? 'M-4.5 6.5 0 1l4.5 5.5'
                : `M-4.5 ${height - 6.5}L0 ${height - 1}l4.5-5.5`
            }
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={transition}
          />
        ) : null}
      </g>
    ))}
  </g>
)
