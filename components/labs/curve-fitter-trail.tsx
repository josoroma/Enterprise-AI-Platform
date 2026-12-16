import { motion, type Transition } from 'motion/react'

import { DOT_RADIUS, PAST_RADIUS } from '@/lib/labs/curve-fitter/constants'
import type { Trail } from '@/lib/labs/curve-fitter/types'

type CurveFitterTrailProps = {
  kind: 'known' | 'fresh'
  trail: Trail
  transition: Transition
}

/** The errors tried so far. The current one is a bigger dot that travels. */
export const CurveFitterTrail = ({
  kind,
  trail: { now, past, links },
  transition,
}: CurveFitterTrailProps) => (
  <>
    <g
      className={
        kind === 'known'
          ? 'stroke-foreground/45 stroke-[1.75]'
          : 'stroke-foreground stroke-[2.25]'
      }
    >
      {links.map(({ complexity, from, to }) => (
        <motion.line
          key={complexity}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={transition}
        />
      ))}
    </g>
    <g
      className={
        kind === 'known'
          ? 'fill-foreground stroke-card stroke-1'
          : 'fill-card stroke-foreground stroke-2'
      }
    >
      {past.map(({ complexity, x, y }) => (
        <circle key={complexity} cx={x} cy={y} r={PAST_RADIUS} />
      ))}
      <motion.circle
        r={DOT_RADIUS}
        initial={false}
        animate={{ cx: now.x, cy: now.y }}
        transition={transition}
      />
    </g>
  </>
)
