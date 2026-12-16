import { motion } from 'motion/react'

import { STRIP, SWEEP_SECONDS } from '@/lib/labs/inference-modes/constants'

type InferenceModesSweepProps = { height: number }

/**
 * The hour of the day, which crosses a strip once and goes away. It moves by its
 * attributes, as the bars it uncovers do: a transform would run ahead of them.
 */
export const InferenceModesSweep = ({ height }: InferenceModesSweepProps) => (
  <motion.line
    initial={{ x1: 0, x2: 0, opacity: 1 }}
    animate={{ x1: STRIP.width, x2: STRIP.width, opacity: [1, 1, 0] }}
    transition={{
      duration: SWEEP_SECONDS,
      ease: 'linear',
      opacity: { duration: SWEEP_SECONDS + 0.2, times: [0, 0.86, 1] },
    }}
    y2={height}
    strokeWidth={2}
    className='stroke-foreground'
  />
)
