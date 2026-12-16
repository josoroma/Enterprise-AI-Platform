import { motion, type Transition } from 'motion/react'

import { THREAD_LOOKS } from '@/lib/labs/prompt-builder/constants'
import type { Places, Thread } from '@/lib/labs/prompt-builder/types'

type PromptBuilderThreadsProps = {
  threads: Thread[]
  places: Places | null
  transition: Transition
}

/**
 * Ties each line to the piece it came from. A copy has a double thread, and a
 * missing fact a dotted one, which fades in because its dots cannot be drawn.
 */
export const PromptBuilderThreads = ({
  threads,
  places,
  transition,
}: PromptBuilderThreadsProps) =>
  places ? (
    <svg
      aria-hidden
      viewBox={`0 0 ${places.width} ${places.height}`}
      className='pointer-events-none absolute inset-0 size-full overflow-visible fill-none'
    >
      {threads.map(({ key, path, mark }) => (
        <g key={key}>
          <motion.path
            d={path}
            initial={mark === 'gap' ? { opacity: 0 } : { pathLength: 0 }}
            animate={mark === 'gap' ? { opacity: 1 } : { pathLength: 1 }}
            transition={transition}
            className={THREAD_LOOKS[mark]}
          />
          {mark === 'copied' ? (
            <path d={path} className='stroke-card stroke-2' />
          ) : null}
        </g>
      ))}
    </svg>
  ) : null
