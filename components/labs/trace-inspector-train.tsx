import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { CARS } from '@/lib/labs/trace-inspector/constants'

type TraceInspectorTrainProps = {
  isWide: boolean
  isOff: boolean
  /** It starts again on the track, so that it is seen to leave it. */
  startsOn: boolean
  tilt: Transition
}

/** An engine and a coach from above. Off the track, the engine points at its step. */
export const TraceInspectorTrain = ({
  isWide,
  isOff,
  startsOn,
  tilt,
}: TraceInspectorTrainProps) => (
  <div
    className={cn(
      'absolute',
      isWide
        ? 'top-0 left-[calc(var(--at)*1%+var(--off)*var(--u))] h-full w-[calc(var(--u)*4.25)] -translate-x-1/2'
        : 'top-[calc(var(--at)*1%+var(--off)*var(--u))] left-0 size-[calc(var(--u)*3.5)] -translate-y-1/2',
    )}
  >
    <svg
      viewBox={isWide ? '-34 -28 68 56' : '-28 -28 56 56'}
      className={cn(
        'size-full overflow-visible',
        !isWide && '-scale-y-100 rotate-90',
      )}
    >
      <motion.g
        initial={startsOn ? CARS.onTrack : false}
        animate={isOff ? CARS.coachOff : CARS.onTrack}
        transition={tilt}
      >
        <rect
          x={-30}
          y={-9}
          width={28}
          height={18}
          rx={4}
          className='fill-signal stroke-card stroke-[1.5]'
        />
        <path
          d='M-25 -4.5h18M-25 4.5h18'
          strokeWidth={2}
          strokeLinecap='round'
          className='stroke-background'
        />
      </motion.g>
      <motion.g
        initial={startsOn ? CARS.onTrack : false}
        animate={isOff ? CARS.engineOff : CARS.onTrack}
        transition={tilt}
      >
        <path
          d='M4 -9H17C26 -9 31 -5 31 0S26 9 17 9H4A4 4 0 0 1 0 5V-5A4 4 0 0 1 4 -9z'
          className='fill-signal stroke-card stroke-[1.5]'
        />
        <path
          d='M17 -6.5L22.5 -4.5V4.5L17 6.5z'
          strokeWidth={1.5}
          strokeLinejoin='round'
          className='fill-background stroke-background'
        />
        <path
          d='M4 -4.5h7M4 4.5h7'
          strokeWidth={2}
          strokeLinecap='round'
          className='stroke-background'
        />
      </motion.g>
    </svg>
  </div>
)
