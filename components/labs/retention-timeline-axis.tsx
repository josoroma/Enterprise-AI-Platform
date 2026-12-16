import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  NEVER,
  RETENTION_TIMELINE_TEXT as TEXT,
} from '@/lib/labs/retention-timeline/constants'
import type { TrackPicture } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineAxisProps = { locale: Locale; picture: TrackPicture }

/** The dates the sliders can take. They are evenly spaced, and it says so. */
export const RetentionTimelineAxis = ({
  locale,
  picture: { frame, height, marks, units, scaleX, band },
}: RetentionTimelineAxisProps) => {
  const { width, axis } = frame
  const top = height - axis.height
  return (
    <g className='fill-muted-foreground'>
      <path
        d={`M${band.start} ${top}H${band.end}${marks
          .map(({ x }) => `M${x} ${top}v${axis.tick}`)
          .join('')}`}
        className='stroke-foreground/50'
      />
      <text x={1} y={top + axis.numberY}>
        {TEXT.today[locale]}
      </text>
      {marks.map(({ id, x, label, isSet }) => (
        <text
          key={id}
          x={id === NEVER ? width - 1 : x}
          y={top + axis.numberY}
          textAnchor={id === NEVER ? 'end' : 'middle'}
          className={cn(
            'tabular-nums',
            // On the narrowest screens "never" has no room to be bold.
            isSet && 'fill-foreground font-medium @[19rem]/lab:font-semibold',
          )}
        >
          {label}
        </text>
      ))}
      {units.map(({ id, x, text }) => (
        <text key={id} x={x} y={top + axis.unitY} textAnchor='middle'>
          {text}
        </text>
      ))}
      <text x={scaleX} y={top + axis.unitY} textAnchor='middle'>
        {TEXT.scale[locale]}
      </text>
    </g>
  )
}
