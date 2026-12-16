import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  CLASH_PATH,
  LAND_TRANSITION,
  SHAPE_LOOKS,
} from '@/lib/labs/dataset-curator/constants'
import type { Strip } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorStripProps = {
  strip: Strip
  runs: number
  still: boolean
  className: string
}

/** What the model was trained with, as small marks under each column. */
export const DatasetCuratorStrip = ({
  strip: { frame, marks, clashes },
  runs,
  still,
  className,
}: DatasetCuratorStripProps) => {
  const { height, radius } = frame.strip
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('h-auto w-full', className)}
    >
      <motion.g
        key={runs}
        initial={runs > 0 && !still ? { y: -height } : false}
        animate={{ y: 0 }}
        transition={LAND_TRANSITION}
      >
        {marks.map(({ key, shape, x, y, scale }) => {
          const look = SHAPE_LOOKS[shape]
          return (
            <rect
              key={key}
              x={-radius}
              y={-radius}
              width={2 * radius}
              height={2 * radius}
              rx={look.corner * radius}
              transform={`translate(${x} ${y}) rotate(${look.rotate}) scale(${look.scale * scale})`}
              className='fill-signal'
            />
          )
        })}
        {clashes.map(({ x, y, scale }) => (
          <path
            key={x}
            d={CLASH_PATH}
            transform={`translate(${x} ${y}) scale(${scale})`}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-foreground stroke-[1.75]'
          />
        ))}
      </motion.g>
    </svg>
  )
}
