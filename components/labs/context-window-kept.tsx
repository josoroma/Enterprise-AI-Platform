import { motion, type Transition } from 'motion/react'

import { ContextWindowBlocks } from '@/components/labs/context-window-blocks'
import type { Frame, RowPlace } from '@/lib/labs/context-window/types'

type ContextWindowKeptProps = {
  frame: Frame
  row: RowPlace
  canMove: boolean
  transition: Transition
}

/** The block of exact copies. The threads go behind it, in and out. */
export const ContextWindowKept = ({
  frame,
  row: { y, blocks },
  canMove,
  transition,
}: ContextWindowKeptProps) => (
  <g transform={`translate(0 ${y})`}>
    <motion.g
      initial={canMove ? { y: -frame.pitch, opacity: 0.4 } : false}
      animate={{ y: 0, opacity: 1 }}
      transition={transition}
    >
      <ContextWindowBlocks
        blocks={blocks.filter(({ kind }) => kind === 'kept')}
        height={frame.bar}
        canMove={canMove}
        transition={transition}
      />
    </motion.g>
  </g>
)
