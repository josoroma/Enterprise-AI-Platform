import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { TrackPicture } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineStretchProps = {
  id: string
  band: TrackPicture['band']
  transition: Transition
}

/**
 * The part of the band where data exists: plain while it is at hand and hatched
 * in the archive. The arrow at its end says it goes on forever.
 */
export const RetentionTimelineStretch = ({
  id,
  band: { y, height, start, end, archiveX, deleteX, isArchived, isForever },
  transition,
}: RetentionTimelineStretchProps) => {
  const shared = { initial: false, transition, height, rx: 6 } as const
  const atHand = { width: archiveX - start }
  const archived = { width: deleteX - archiveX }
  const middle = y + height / 2
  return (
    <g strokeWidth={1.5}>
      <defs>
        <pattern
          id={`${id}-hatch`}
          width={7}
          height={7}
          patternUnits='userSpaceOnUse'
          patternTransform='rotate(45)'
        >
          <path d='M0 0V7' strokeWidth={2} className='stroke-foreground/20' />
        </pattern>
      </defs>
      <motion.rect
        {...shared}
        animate={atHand}
        x={start}
        y={y}
        className='fill-card'
      />
      <motion.rect
        {...shared}
        animate={atHand}
        x={start}
        y={y}
        className='fill-signal/15 stroke-signal'
      />
      <motion.g
        initial={false}
        animate={{ x: archiveX }}
        transition={transition}
        className={cn('transition-opacity', !isArchived && 'opacity-0')}
      >
        <motion.rect
          {...shared}
          animate={archived}
          y={y}
          className='fill-card'
        />
        <motion.rect
          {...shared}
          animate={archived}
          y={y}
          fill={`url(#${id}-hatch)`}
          className='stroke-foreground/70'
        />
      </motion.g>
      <path
        d={`M${end + 3} ${middle - 8}L${end + 10} ${middle}L${end + 3} ${middle + 8}Z`}
        strokeLinejoin='round'
        className={cn(
          'transition-opacity',
          isArchived
            ? 'fill-foreground/70 stroke-foreground/70'
            : 'fill-signal stroke-signal',
          !isForever && 'opacity-0',
        )}
      />
    </g>
  )
}
