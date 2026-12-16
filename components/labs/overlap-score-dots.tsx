import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  LAND_SECONDS,
  LEAVE_TRANSITION,
  MEASURES,
  REACH_SECONDS,
  TONES,
} from '@/lib/labs/overlap-score/constants'
import type { Track } from '@/lib/labs/overlap-score/types'

type OverlapScoreDotsProps = {
  tracks: Track[]
  radius: number
  isStill: boolean
}

/** Each summary is its number, at the height of its score. */
export const OverlapScoreDots = ({
  tracks,
  radius,
  isStill,
}: OverlapScoreDotsProps) => (
  <g className='font-mono font-medium'>
    {tracks.map(({ id, number, tone, isOpen, places }) =>
      places.map(({ x, y, isShown, turn }, index) => (
        <g key={`${id} ${MEASURES[index]}`} transform={`translate(${x} ${y})`}>
          <motion.g
            initial={false}
            animate={{ scale: isShown ? 1 : 0.5, opacity: isShown ? 1 : 0 }}
            transition={
              isStill
                ? STILL_TRANSITION
                : isShown
                  ? {
                      duration: LAND_SECONDS,
                      delay: (turn + 1) * REACH_SECONDS - LAND_SECONDS,
                    }
                  : LEAVE_TRANSITION
            }
          >
            <circle
              r={radius}
              strokeWidth={isOpen || tone !== 'plain' ? 2 : 1.5}
              className={cn(
                'transition-colors duration-200',
                TONES[tone][isOpen ? 'solid' : 'hollow'],
              )}
            />
            <text
              dy='0.34em'
              className={cn(
                'transition-colors duration-200',
                isOpen ? 'fill-background' : TONES[tone].number,
              )}
            >
              {number}
            </text>
          </motion.g>
        </g>
      )),
    )}
  </g>
)
