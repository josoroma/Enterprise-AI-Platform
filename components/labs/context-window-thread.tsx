import { motion, type Transition } from 'motion/react'

import type { ThreadPlace } from '@/lib/labs/context-window/types'

type ContextWindowThreadProps = {
  thread: ThreadPlace
  transition: Transition
}

/**
 * A fact on its way down the requests: a line while Claude has it exactly,
 * dashes where a summary is all that is left.
 */
export const ContextWindowThread = ({
  thread: { exact, vague },
  transition,
}: ContextWindowThreadProps) => {
  const move = { initial: false, transition } as const
  return (
    <g strokeLinecap='round' strokeLinejoin='round' className='fill-none'>
      <motion.path
        {...move}
        animate={{ d: exact }}
        strokeWidth={5}
        className='stroke-card'
      />
      <motion.path
        {...move}
        animate={{ d: vague }}
        strokeWidth={5}
        className='stroke-card'
      />
      <motion.path
        {...move}
        animate={{ d: exact }}
        strokeWidth={2}
        className='stroke-foreground'
      />
      <motion.path
        {...move}
        animate={{ d: vague }}
        strokeWidth={2}
        strokeDasharray='1 4.5'
        className='stroke-foreground'
      />
    </g>
  )
}
