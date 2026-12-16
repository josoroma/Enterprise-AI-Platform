import { InferenceModesPin } from '@/components/labs/inference-modes-pin'
import { InferenceModesSweep } from '@/components/labs/inference-modes-sweep'
import { cn } from '@/lib/design/cn'
import { HOURS, STRIP } from '@/lib/labs/inference-modes/constants'
import type { RequestMark } from '@/lib/labs/inference-modes/types'

type InferenceModesLaneProps = {
  label: string
  description: string
  marks: RequestMark[]
  /** The request the closer look opens, as a share of the day. */
  arrivesAt: number | null
  /** Which day is passing. Another one starts it again. */
  sweep: string | null
}

/** The requests of the day and its hours, which the ways below share. */
export const InferenceModesLane = ({
  label,
  description,
  marks,
  arrivesAt,
  sweep,
}: InferenceModesLaneProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-y-1.5 @xl:grid-cols-[26%_48%_26%]'>
    <p className='text-sm font-medium'>{label}</p>
    <div className='@xl:col-start-2'>
      <svg
        role='img'
        aria-label={description}
        viewBox={`0 0 ${STRIP.width} ${STRIP.laneHeight}`}
        className='block w-full'
      >
        {marks.map(({ x, height }) => (
          <rect
            key={x}
            x={x}
            y={STRIP.laneHeight - 1 - height}
            width={STRIP.mark}
            height={height}
            rx={1}
            className='fill-foreground'
          />
        ))}
        <path
          d={`M0 ${STRIP.laneHeight - 0.5}H${STRIP.width}`}
          className='stroke-foreground/50'
        />
        {arrivesAt === null ? null : (
          <InferenceModesPin
            arrivesAt={arrivesAt}
            height={STRIP.laneHeight}
            hasDot
          />
        )}
        {sweep ? (
          <InferenceModesSweep key={sweep} height={STRIP.laneHeight} />
        ) : null}
      </svg>
      <p aria-hidden className='relative h-5 text-xs text-muted-foreground'>
        {HOURS.map((hour) => (
          <span
            key={hour}
            style={{ left: `${(hour / 24) * 100}%` }}
            className={cn(
              'absolute top-1 -translate-x-1/2 whitespace-nowrap tabular-nums first:translate-x-0 last:-translate-x-full',
              hour % 12 === 6 && 'hidden @min-[14rem]:block',
            )}
          >
            {hour}:00
          </span>
        ))}
      </p>
    </div>
  </div>
)
