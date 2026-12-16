import { ErrorReportAgent } from '@/components/labs/error-report-agent'
import { ErrorReportRoad } from '@/components/labs/error-report-road'
import { ErrorReportSlip } from '@/components/labs/error-report-slip'
import { cn } from '@/lib/design/cn'
import {
  followResult,
  heightOf,
  roadY,
  toPath,
  traceEntry,
  traceRoad,
} from '@/lib/labs/error-report/roads'
import type { Frame, RoadsView } from '@/lib/labs/error-report/types'

type ErrorReportRoadsProps = RoadsView & { frame: Frame; className?: string }

/**
 * The roads at one size. Each is drawn twice, its edge and then its surface, so
 * they open into one another without a line across.
 */
export const ErrorReportRoads = ({
  frame,
  roads,
  taken,
  laps,
  tone,
  at,
  name,
  closedWord,
  description,
  className,
}: ErrorReportRoadsProps) => {
  const total = roads.length
  const height = heightOf(frame, total)
  const trip = followResult(frame, total, taken, laps, at ?? 1)
  const lines = [
    { id: 'entry', d: toPath(traceEntry(frame, total)), isClosed: false },
    ...roads.map(({ id, closedBy }, index) => ({
      id,
      d: toPath(traceRoad(frame, total, index)),
      isClosed: closedBy !== null,
    })),
  ]
  const isMoving = at !== null
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('overflow-visible', className)}
    >
      {[
        {
          layer: 'edge',
          width: frame.road + 2,
          open: 'stroke-foreground/30',
          closed: 'stroke-foreground/15',
        },
        {
          layer: 'surface',
          width: frame.road,
          open: 'stroke-secondary',
          closed: 'stroke-card',
        },
      ].map(({ layer, width, open, closed }) =>
        // The closed ones go first, or they would cut into the open ones.
        lines
          .toSorted((a, b) => Number(b.isClosed) - Number(a.isClosed))
          .map(({ id, d, isClosed }) => (
            <path
              key={`${layer} ${id}`}
              d={d}
              strokeWidth={width}
              className={cn('fill-none', isClosed ? closed : open)}
            />
          )),
      )}
      <path
        d={toPath(trip.trail)}
        strokeWidth={3}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn(
          'fill-none',
          isMoving || tone === 'half'
            ? 'stroke-signal'
            : tone === 'good'
              ? 'stroke-success'
              : 'stroke-destructive',
        )}
      />
      {roads.map((road, index) => (
        <ErrorReportRoad
          key={road.id}
          frame={frame}
          road={road}
          y={roadY(frame, index)}
          closedWord={closedWord}
          tone={road.isTaken && !isMoving ? tone : null}
          arrivals={road.isTaken ? trip.arrivals : 0}
        />
      ))}
      <ErrorReportAgent frame={frame} y={height / 2} name={name} />
      {isMoving ? <ErrorReportSlip place={trip.place} /> : null}
    </svg>
  )
}
