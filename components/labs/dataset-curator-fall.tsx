import { motion } from 'motion/react'

import { FALL_SECONDS, SHAPE_LOOKS } from '@/lib/labs/dataset-curator/constants'
import type { Frame, Place, Shape } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorFallProps = {
  shape: Shape
  from: Place
  /** How far down it goes before it is out of sight. */
  to: number
  frame: Frame
}

/** A copy of what an example teaches, on its way into the model. */
export const DatasetCuratorFall = ({
  shape,
  from,
  to,
  frame: { radius, strip },
}: DatasetCuratorFallProps) => {
  const { corner, rotate, scale } = SHAPE_LOOKS[shape]
  return (
    <motion.g
      initial={{ x: from.x, y: from.y, scale: 1, opacity: 1 }}
      animate={{
        y: to,
        scale: (strip.radius / radius) * 1.6,
        opacity: [1, 1, 0],
      }}
      transition={{
        duration: FALL_SECONDS,
        ease: 'easeIn',
        opacity: { duration: FALL_SECONDS, times: [0, 0.96, 1] },
      }}
    >
      <rect
        x={-radius}
        y={-radius}
        width={2 * radius}
        height={2 * radius}
        rx={corner * radius}
        transform={`rotate(${rotate}) scale(${scale})`}
        className='fill-signal'
      />
    </motion.g>
  )
}
