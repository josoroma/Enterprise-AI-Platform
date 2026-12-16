import { motion } from 'motion/react'

import { InferenceModesPin } from '@/components/labs/inference-modes-pin'
import { InferenceModesSweep } from '@/components/labs/inference-modes-sweep'
import { cn } from '@/lib/design/cn'
import {
  HOURS,
  MACHINE_CLASSES,
  STRIP,
  SWEEP_SECONDS,
} from '@/lib/labs/inference-modes/constants'
import type { DayRow } from '@/lib/labs/inference-modes/types'
import { placeTime } from '@/lib/labs/inference-modes/utils'

type InferenceModesStripProps = {
  row: DayRow
  id: string
  arrivesAt: number | null
  isSweeping: boolean
}

/**
 * The day of one way to answer: when the machine is on and how much of that it
 * works, or the requests turned away.
 */
export const InferenceModesStrip = ({
  row: { bars, work, refused, isTried, isSelected },
  id,
  arrivesAt,
  isSweeping,
}: InferenceModesStripProps) => (
  <svg
    aria-hidden
    viewBox={`0 0 ${STRIP.width} ${STRIP.height}`}
    className='block w-full'
  >
    <rect
      x={0.5}
      y={0.5}
      width={STRIP.width - 1}
      height={STRIP.height - 1}
      rx={3}
      className={cn(
        isTried
          ? 'fill-background stroke-foreground/25'
          : 'fill-none stroke-foreground/35 [stroke-dasharray:3_3]',
      )}
    />
    {HOURS.slice(1, -1).map((hour) => (
      <path
        key={hour}
        d={`M${placeTime(hour * 3600)} 1v${STRIP.height - 2}`}
        className='stroke-foreground/15'
      />
    ))}
    {arrivesAt === null ? null : (
      <InferenceModesPin arrivesAt={arrivesAt} height={STRIP.height} />
    )}
    <clipPath id={id}>
      {isSweeping ? (
        <motion.rect
          initial={{ width: 0 }}
          animate={{ width: STRIP.width }}
          transition={{ duration: SWEEP_SECONDS, ease: 'linear' }}
          height={STRIP.height}
        />
      ) : (
        <rect width={STRIP.width} height={STRIP.height} />
      )}
    </clipPath>
    <g clipPath={`url(#${id})`} className='[&>*]:transition-colors'>
      {/* The border stays inside, so a bar is as long as it says. */}
      {bars.map(({ x, width }) => (
        <rect
          key={`on ${x}`}
          x={x + 0.5}
          y={0.5}
          width={Math.max(width - 1, 0.1)}
          height={STRIP.height - 1}
          rx={Math.min(2, (width - 1) / 2)}
          className={MACHINE_CLASSES[isSelected ? 'selected' : 'tried'].on}
        />
      ))}
      {work.map(({ x, width }) => (
        <rect
          key={`work ${x}`}
          x={x}
          width={width}
          height={STRIP.height}
          className={MACHINE_CLASSES[isSelected ? 'selected' : 'tried'].work}
        />
      ))}
      {refused.map((x) => (
        <path
          key={x}
          d={`M${x - 3.5} 4.5l7 7m0-7l-7 7`}
          strokeWidth={1.75}
          strokeLinecap='round'
          className={cn(
            'fill-none',
            isSelected ? 'stroke-destructive' : 'stroke-foreground/60',
          )}
        />
      ))}
    </g>
    {isSweeping ? <InferenceModesSweep height={STRIP.height} /> : null}
  </svg>
)
