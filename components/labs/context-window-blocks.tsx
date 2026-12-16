import { motion, type Transition } from 'motion/react'

import { KIND_FILLS, OUTLINED } from '@/lib/labs/context-window/constants'
import type { BlockPlace } from '@/lib/labs/context-window/types'

type ContextWindowBlocksProps = {
  blocks: readonly BlockPlace[]
  height: number
  /** Whether a new row may come from the one above. */
  canMove: boolean
  transition: Transition
}

/** The blocks of one request, side by side. A missing one has no width. */
export const ContextWindowBlocks = ({
  blocks,
  height,
  canMove,
  transition,
}: ContextWindowBlocksProps) => (
  <g>
    {blocks.map(({ id, kind, x, width, from }) => {
      const inset = OUTLINED.includes(kind) ? 0.75 : 0
      const shape = (box: { x: number; width: number }) => ({
        x: box.x + inset,
        width: Math.max(box.width - 1 - 2 * inset, 0),
        opacity: box.width > 0 ? 1 : 0,
      })
      return (
        <motion.rect
          key={id}
          initial={canMove ? shape(from) : false}
          animate={shape({ x, width })}
          transition={transition}
          y={inset}
          height={height - 2 * inset}
          rx={2}
          strokeWidth={1.5}
          className={KIND_FILLS[kind]}
        />
      )
    })}
  </g>
)
