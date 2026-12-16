import { AnimatePresence } from 'motion/react'

import { ClaimCheckerThread } from '@/components/labs/claim-checker-thread'
import type { Places, Thread } from '@/lib/labs/claim-checker/types'

type ClaimCheckerThreadsProps = {
  threads: Thread[]
  places: Places | null
  picture: string
  isStill: boolean
}

/**
 * Over the page, in its own units: the texts decide where each row is. Its size
 * is the one measured, so a row that grows never stretches the threads.
 */
export const ClaimCheckerThreads = ({
  threads,
  places,
  picture,
  isStill,
}: ClaimCheckerThreadsProps) => {
  const { width, height } = places ?? { width: 0, height: 0 }
  return (
    <svg
      role='img'
      aria-label={picture}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className='pointer-events-none absolute top-0 left-0 fill-none'
    >
      <AnimatePresence>
        {threads.map(({ key, ...thread }) => (
          <ClaimCheckerThread key={key} {...thread} isStill={isStill} />
        ))}
      </AnimatePresence>
    </svg>
  )
}
