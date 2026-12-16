import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  LEAVE_TRANSITION,
  SNAP,
  SNAP_TRANSITION,
  THREAD_COLORS,
  THREAD_SECONDS,
  THREAD_TRANSITION,
} from '@/lib/labs/claim-checker/constants'
import type { Thread } from '@/lib/labs/claim-checker/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'

type ClaimCheckerThreadProps = Omit<Thread, 'key'> & { isStill: boolean }

/**
 * A thread goes out from its claim. One that does not hold breaks on the way
 * back, and a piece stays on each side. Half an answer gives a dotted one, which
 * fades in: growing uses the dashes of the line.
 */
export const ClaimCheckerThread = ({
  kind,
  isCurrent,
  path,
  back,
  middle,
  isStill,
}: ClaimCheckerThreadProps) => {
  const look = cn(
    THREAD_COLORS[kind],
    isCurrent ? 'stroke-[2.5]' : 'stroke-[1.75]',
  )
  return (
    <motion.g
      strokeLinecap='round'
      exit={{ opacity: 0 }}
      transition={isStill ? STILL_TRANSITION : LEAVE_TRANSITION}
    >
      <motion.path
        d={path}
        {...(kind === 'waiting'
          ? { initial: { opacity: 0 }, animate: { opacity: 1 } }
          : {
              initial: { pathLength: 0 },
              animate: { pathLength: back ? [0, 1, SNAP.claim] : 1 },
            })}
        transition={
          isStill
            ? STILL_TRANSITION
            : back
              ? SNAP_TRANSITION
              : THREAD_TRANSITION
        }
        className={look}
      />
      {back ? (
        <motion.path
          d={back}
          initial={{ pathLength: 0 }}
          animate={{ pathLength: [0, 1, SNAP.note] }}
          transition={isStill ? STILL_TRANSITION : SNAP_TRANSITION}
          className={look}
        />
      ) : null}
      {kind === 'contradicted' ? (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={
            isStill
              ? STILL_TRANSITION
              : { ...THREAD_TRANSITION, delay: THREAD_SECONDS }
          }
        >
          <g transform={`translate(${middle.x} ${middle.y})`}>
            <circle
              r={9}
              className='fill-card stroke-destructive stroke-[1.5]'
            />
            <path
              d='M-3.5 -3.5 3.5 3.5M3.5 -3.5 -3.5 3.5'
              className='stroke-destructive stroke-[2.25]'
            />
          </g>
        </motion.g>
      ) : null}
    </motion.g>
  )
}
