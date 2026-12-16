import { motion, type Transition } from 'motion/react'

import { SHAPE_LOOKS } from '@/lib/labs/dataset-curator/constants'
import type { Shape } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorShapeProps = {
  shape: Shape
  radius: number
  transition: Transition
  className: string
}

/** The shape of what an example teaches. One turns into another. */
export const DatasetCuratorShape = ({
  shape,
  radius,
  transition,
  className,
}: DatasetCuratorShapeProps) => {
  const { corner, rotate, scale } = SHAPE_LOOKS[shape]
  return (
    <motion.rect
      x={-radius}
      y={-radius}
      width={2 * radius}
      height={2 * radius}
      initial={false}
      animate={{ rx: corner * radius, rotate, scale }}
      transition={transition}
      className={className}
    />
  )
}
