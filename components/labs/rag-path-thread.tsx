import { motion, type Transition } from 'motion/react'

import type { Thread } from '@/lib/labs/rag-path/types'

type RagPathThreadProps = {
  thread: Thread
  transition: Transition
}

/** Grows from where something leaves to where it arrives. */
export const RagPathThread = ({
  thread: { path, isEmpty },
  transition,
}: RagPathThreadProps) =>
  isEmpty ? (
    <path
      d={path}
      className='fill-none stroke-foreground/50 stroke-2 [stroke-dasharray:3_3]'
    />
  ) : (
    <motion.path
      key={path}
      d={path}
      initial={{ pathLength: 0 }}
      animate={{ pathLength: 1 }}
      transition={transition}
      className='fill-none stroke-signal stroke-2'
    />
  )
