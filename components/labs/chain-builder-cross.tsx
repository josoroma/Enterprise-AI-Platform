import { motion, type Transition } from 'motion/react'

import type { Point } from '@/lib/labs/chain-builder/types'

type ChainBuilderCrossProps = { at: Point; transition: Transition }

/** Marks the place where the piece stopped. */
export const ChainBuilderCross = ({
  at: { x, y },
  transition,
}: ChainBuilderCrossProps) => (
  <motion.g
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={transition}
  >
    <g transform={`translate(${x} ${y})`}>
      <circle r={10} className='fill-card' />
      <path
        d='M-5.5-5.5 5.5 5.5M5.5-5.5-5.5 5.5'
        strokeWidth={3}
        strokeLinecap='round'
        className='stroke-destructive'
      />
    </g>
  </motion.g>
)
