import { cn } from '@/lib/design/cn'
import { ENVELOPE, MARKS } from '@/lib/labs/batch-planner/constants'
import type { Frame, Trip } from '@/lib/labs/batch-planner/types'
import { hourX, isLate, stretches } from '@/lib/labs/batch-planner/utils'

type BatchPlannerTripProps = {
  frame: Frame
  trip: Trip
  /** The top of its bar, how tall it is, and the top of its flag. */
  y: number
  bar: number
  flagY: number
}

/**
 * One request: it arrives, waits on a thin line, goes in a batch on a thick
 * one, and comes back with a check or a cross. The flag is its deadline.
 */
export const BatchPlannerTrip = ({
  frame,
  trip,
  y,
  bar,
  flagY,
}: BatchPlannerTripProps) => {
  const late = isLate(trip)
  const middle = y + bar / 2
  const dueX = hourX(frame, trip.due)
  // Inside the end of the bar, or after the letter when there is no bar.
  const isInstant = trip.returns === trip.arrives
  const endX = hourX(frame, trip.returns) + (isInstant ? 10 : -10)
  return (
    <g>
      <path
        d={ENVELOPE}
        transform={`translate(${hourX(frame, trip.arrives)} ${middle})`}
        strokeLinejoin='round'
        className='fill-card stroke-foreground stroke-[1.25]'
      />
      {stretches(trip).map(({ id, kind, isLate: isPast, from, to }) => {
        const tall = kind === 'wait' ? frame.wait : bar
        return (
          <rect
            key={id}
            x={hourX(frame, from)}
            width={hourX(frame, to) - hourX(frame, from)}
            y={middle - tall / 2}
            height={tall}
            className={cn(
              'transition-[x,width] duration-300 ease-out',
              isPast ? 'fill-destructive' : 'fill-signal',
            )}
          />
        )
      })}
      <path
        d={`M${dueX} ${y + bar + 3}V${flagY}h9l-3 4 3 4h-9`}
        strokeWidth={1.75}
        strokeLinejoin='round'
        className='fill-foreground stroke-foreground'
      />
      <g
        className='transition-transform duration-300 ease-out'
        style={{ transform: `translate(${endX}px, ${middle}px)` }}
      >
        <circle
          r={8}
          strokeWidth={2}
          className={cn(
            'stroke-card',
            late ? 'fill-destructive' : 'fill-success',
          )}
        />
        <path
          d={MARKS[late ? 'late' : 'onTime']}
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          className='fill-none stroke-background'
        />
      </g>
    </g>
  )
}
