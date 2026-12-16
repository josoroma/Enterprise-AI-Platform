import { motion } from 'motion/react'

import { PromptTestsMark } from '@/components/labs/prompt-tests-mark'
import { cn } from '@/lib/design/cn'
import { THREAD_LOOKS } from '@/lib/labs/prompt-tests/constants'
import type {
  CaseLine,
  Frame,
  Transitions,
} from '@/lib/labs/prompt-tests/types'

type PromptTestsStripProps = {
  line: CaseLine
  frame: Frame
  row: number
  hasMoved: boolean
  transitions: Transitions
}

/** One case through every run: whole while it passes, frayed where it broke. */
export const PromptTestsStrip = ({
  line: { leader, threads, beads },
  frame,
  row,
  hasMoved,
  transitions: { move, turn },
}: PromptTestsStripProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${frame.row}`}
    className='block w-full overflow-visible'
  >
    {leader === null ? null : (
      <motion.path
        initial={false}
        animate={{ d: leader }}
        transition={move}
        strokeWidth={1.5}
        strokeLinecap='round'
        strokeDasharray='0.1 5'
        className='fill-none stroke-foreground/35'
      />
    )}
    {threads.map(({ id, kind, path }) => (
      <motion.path
        key={`${id}-${kind}`}
        initial={hasMoved ? { d: path, opacity: 0 } : false}
        animate={{ d: path, opacity: 1 }}
        transition={{ d: move, opacity: turn(row) }}
        strokeWidth={kind === 'none' ? 1.5 : frame.thread}
        strokeLinecap='round'
        strokeDasharray={kind === 'none' ? '0.1 5' : undefined}
        className={cn('fill-none', THREAD_LOOKS[kind])}
      />
    ))}
    {beads.map(({ id, x, scale, mark, change }) => (
      <motion.g
        key={id}
        initial={hasMoved ? { x: frame.width, y: frame.row / 2 } : false}
        animate={{ x, y: frame.row / 2 }}
        transition={move}
      >
        <motion.g initial={false} animate={{ scale }} transition={move}>
          <motion.g
            key={mark}
            initial={hasMoved ? { scale: 0.4, opacity: 0 } : false}
            animate={{ scale: 1, opacity: 1 }}
            transition={mark === 'waiting' ? move : turn(row)}
          >
            {change ? (
              <circle
                r={frame.radius.now + 3}
                strokeWidth={2}
                className={cn(
                  'fill-none',
                  change === 'fixed'
                    ? 'stroke-success/45'
                    : 'stroke-destructive/45',
                )}
              />
            ) : null}
            <PromptTestsMark mark={mark} radius={frame.radius.now} />
          </motion.g>
        </motion.g>
      </motion.g>
    ))}
  </svg>
)
