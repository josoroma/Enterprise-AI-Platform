import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  LEAVE_TRANSITION,
  MEASURES,
  REACH_SECONDS,
  TONES,
} from '@/lib/labs/overlap-score/constants'
import type { Track } from '@/lib/labs/overlap-score/types'

type OverlapScoreLinesProps = { tracks: Track[]; isStill: boolean }

export const OverlapScoreLines = ({
  tracks,
  isStill,
}: OverlapScoreLinesProps) => (
  <g className='fill-none'>
    {tracks.map(({ id, tone, isOpen, paths }) => (
      <g
        key={id}
        className={cn(
          'transition-colors duration-200',
          TONES[tone].line,
          isOpen
            ? 'stroke-[3.5]'
            : tone === 'plain'
              ? 'stroke-[1.5]'
              : 'stroke-[2.25]',
        )}
      >
        {paths.map(({ d, isShown, turn }, index) => (
          <motion.path
            key={MEASURES[index]}
            d={d}
            initial={false}
            animate={{ pathLength: isShown ? 1 : 0, opacity: isShown ? 1 : 0 }}
            transition={
              isStill
                ? STILL_TRANSITION
                : isShown
                  ? {
                      duration: REACH_SECONDS,
                      delay: turn * REACH_SECONDS,
                      ease: 'easeInOut',
                      opacity: { duration: 0, delay: turn * REACH_SECONDS },
                    }
                  : LEAVE_TRANSITION
            }
          />
        ))}
      </g>
    ))}
  </g>
)
