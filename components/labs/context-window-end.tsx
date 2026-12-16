import { motion, type Transition } from 'motion/react'

import { CROSS } from '@/lib/labs/context-window/constants'
import type { ThreadPlace } from '@/lib/labs/context-window/types'

type ContextWindowEndProps = {
  end: ThreadPlace['end']
  transition: Transition
}

/** Where a fact has got to: a dot while it is there and a cross when it is gone. */
export const ContextWindowEnd = ({
  end,
  transition,
}: ContextWindowEndProps) => (
  <motion.g
    initial={false}
    transition={transition}
    strokeLinecap='round'
    className='fill-none'
    animate={{ x: end.x, y: end.y }}
  >
    {end.look === 'lost' ? (
      <>
        <path d={`M0 0${CROSS}`} strokeWidth={6} className='stroke-card' />
        <path
          d={`M0 0${CROSS}`}
          strokeWidth={2.5}
          className='stroke-destructive'
        />
      </>
    ) : end.look === 'dot' ? (
      <circle r={3.5} strokeWidth={2} className='fill-foreground stroke-card' />
    ) : null}
  </motion.g>
)
