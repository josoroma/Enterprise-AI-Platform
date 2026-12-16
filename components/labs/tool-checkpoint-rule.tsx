import { motion } from 'motion/react'

import { STILL_TRANSITION } from '@/lib/labs/constants'
import type { Frame, Place } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointRuleProps = { frame: Frame; place: Place; still: boolean }

/** The rule itself, a shield that goes from one place to the next. */
export const ToolCheckpointRule = ({
  frame,
  place,
  still,
}: ToolCheckpointRuleProps) => {
  const [x, y] = (place === 'none' ? frame.prompt : frame[place]).badge
  return (
    <motion.g
      initial={false}
      animate={{ x, y, opacity: place === 'none' ? 0 : 1 }}
      transition={
        still
          ? STILL_TRANSITION
          : { type: 'spring', duration: 0.5, bounce: 0.2 }
      }
      className='pointer-events-none'
    >
      <circle r={10.5} className='fill-signal' />
      <path
        d='M0-6.2 5-4.4V0c0 3-2 5.2-5 6.5C-3 5.2-5 3-5 0v-4.4Z'
        className='fill-background'
      />
      <path
        d='m-2.4 0 1.8 1.9L2.5-1.7'
        strokeWidth={1.6}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-signal'
      />
    </motion.g>
  )
}
