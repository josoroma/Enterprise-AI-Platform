import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Sheet } from '@/lib/labs/prompt-tests/types'

type PromptTestsSizesProps = {
  sheet: Sheet
  hasMoved: boolean
  transition: Transition
}

/** How long each prompt is, with a block for each thing added to it. */
export const PromptTestsSizes = ({
  sheet: { frame, columns, stacks },
  hasMoved,
  transition,
}: PromptTestsSizesProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${frame.size}`}
    className='block w-full overflow-visible'
  >
    {stacks.map(({ id, x, width, blocks }, index) => (
      <motion.g
        key={id}
        initial={hasMoved ? { x: frame.width } : false}
        animate={{ x }}
        transition={transition}
      >
        {blocks.map(({ id: part, isBase, y, height }) => (
          <motion.rect
            key={part}
            initial={
              hasMoved
                ? { x: -width / 2, width, y, height: 0, opacity: 0 }
                : false
            }
            animate={{ x: -width / 2, width, y, height, opacity: 1 }}
            transition={transition}
            rx={1.5}
            className={isBase ? 'fill-foreground/35' : 'fill-signal'}
          />
        ))}
        <text
          y={frame.size - 6}
          textAnchor='middle'
          fontSize={frame.fontSize}
          className={cn(
            'fill-foreground tabular-nums',
            columns[index]?.isNow && 'font-semibold',
          )}
        >
          {columns[index]?.size}
        </text>
      </motion.g>
    ))}
  </svg>
)
