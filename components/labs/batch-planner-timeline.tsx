import { BatchPlannerTrip } from '@/components/labs/batch-planner-trip'
import { cn } from '@/lib/design/cn'
import { HALO, TICKS } from '@/lib/labs/batch-planner/constants'
import type { Frame, TimelineView } from '@/lib/labs/batch-planner/types'
import { hourX } from '@/lib/labs/batch-planner/utils'

type BatchPlannerTimelineProps = TimelineView & {
  frame: Frame
  className: string
}

/**
 * Three days of batches, and four requests. The first just misses a batch, so
 * it is the one drawn large, with its sum under it.
 */
export const BatchPlannerTimeline = ({
  frame,
  description,
  departures,
  trips,
  title,
  rest,
  due,
  sum,
  className,
}: BatchPlannerTimelineProps) => {
  const [worst, ...others] = trips
  const { axisY, left, width, height } = frame
  const dueX = worst ? hourX(frame, worst.due) : left
  // Past the middle there is no room for the deadline after its flag.
  const isDueBefore = dueX > width / 2
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('overflow-visible', className)}
    >
      <line
        x1={left}
        x2={width - 8}
        y1={axisY}
        y2={axisY}
        className='stroke-foreground/40'
      />
      {TICKS.map((hour) => (
        <text
          key={hour}
          x={hourX(frame, hour)}
          y={axisY - 13}
          textAnchor='middle'
          className='fill-muted-foreground tabular-nums'
        >
          {hour} h
        </text>
      ))}
      {departures.map((hour) => (
        <g key={hour} transform={`translate(${hourX(frame, hour)} 0)`}>
          <line
            y1={axisY}
            y2={height}
            strokeDasharray='2 4'
            className='stroke-foreground/35'
          />
          <path
            d={`M-4.5 ${axisY - 4}h9l-4.5 8z`}
            className='fill-foreground'
          />
        </g>
      ))}
      <text
        x={left}
        y={frame.worst.titleY}
        className={cn('fill-foreground font-semibold', HALO)}
      >
        {title}
      </text>
      {worst ? (
        <BatchPlannerTrip
          frame={frame}
          trip={worst}
          y={frame.worst.barY}
          bar={frame.worst.bar}
          flagY={frame.worst.flagY - 10}
        />
      ) : null}
      <text
        x={dueX + (isDueBefore ? -6 : 13)}
        y={frame.worst.flagY}
        textAnchor={isDueBefore ? 'end' : 'start'}
        className={cn('fill-foreground', HALO)}
      >
        {due}
      </text>
      <text
        x={left}
        y={frame.worst.sumY}
        className={cn('fill-foreground tabular-nums', HALO)}
      >
        {sum.parts}{' '}
        <tspan
          className={cn(
            'font-semibold',
            sum.isLate ? 'fill-destructive' : 'fill-success',
          )}
        >
          {sum.total}
        </tspan>
      </text>
      <text
        x={left}
        y={frame.rest.titleY}
        className={cn('fill-muted-foreground', HALO)}
      >
        {rest}
      </text>
      {others.map((trip, index) => (
        <BatchPlannerTrip
          key={trip.arrives}
          frame={frame}
          trip={trip}
          y={frame.rest.barY + index * frame.rest.gap}
          bar={frame.rest.bar}
          flagY={frame.rest.barY + index * frame.rest.gap - 4}
        />
      ))}
    </svg>
  )
}
