import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Sheet, Transitions } from '@/lib/labs/prompt-tests/types'

type PromptTestsScoresProps = {
  sheet: Sheet
  hasMoved: boolean
  transitions: Transitions
}

/** How many cases pass in each run, once the last of them has turned. */
export const PromptTestsScores = ({
  sheet: { frame, columns },
  hasMoved,
  transitions: { move, turn },
}: PromptTestsScoresProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${frame.score}`}
    className='block w-full overflow-visible'
  >
    {columns.map(({ id, x, isNow, isWaiting, passing, marks }) => (
      <motion.g
        key={id}
        initial={hasMoved ? { x: frame.width } : false}
        animate={{ x }}
        transition={move}
      >
        <motion.text
          key={isWaiting ? 'waiting' : 'run'}
          initial={hasMoved ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={isWaiting ? move : turn(marks.length)}
          y={frame.score / 2}
          textAnchor='middle'
          dominantBaseline='central'
          fontSize={isNow ? frame.nowFontSize : frame.fontSize}
          className={cn(
            'tabular-nums',
            isNow && 'font-semibold',
            passing === marks.length ? 'fill-success' : 'fill-foreground',
          )}
        >
          {isWaiting ? '?' : passing}/{marks.length}
        </motion.text>
      </motion.g>
    ))}
  </svg>
)
