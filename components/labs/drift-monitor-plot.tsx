import { DriftMonitorFlag } from '@/components/labs/drift-monitor-flag'
import { cn } from '@/lib/design/cn'
import { CHECKS, WEEKS } from '@/lib/labs/drift-monitor/constants'
import type {
  DriftCaptions,
  DriftPicture,
} from '@/lib/labs/drift-monitor/types'
import { placeCount, weekX } from '@/lib/labs/drift-monitor/utils'

type DriftMonitorPlotProps = { picture: DriftPicture; captions: DriftCaptions }

/** The good forecasts of each week, the alert and the flags of the season. */
export const DriftMonitorPlot = ({
  picture,
  captions,
}: DriftMonitorPlotProps) => {
  const { frame, line, tip, idleLine, idleName, gain } = picture
  const { change, alert, flags, ticks } = picture
  const { plot, grip } = frame
  const right = weekX(frame, WEEKS)
  return (
    <>
      <text y={frame.titleY} className='fill-foreground font-medium'>
        {captions.title}
      </text>
      <text
        x={frame.width}
        y={frame.titleY}
        textAnchor='end'
        className='fill-foreground font-semibold tabular-nums'
      >
        {captions.total}
      </text>
      <rect
        x={change.x}
        y={plot.top - 4}
        width={change.width}
        height={plot.bottom - plot.top + 4}
        className='fill-foreground/8'
      />
      <text
        x={change.labelX}
        y={frame.changeY}
        textAnchor='middle'
        className='fill-foreground'
      >
        {captions.change}
      </text>
      {[CHECKS, CHECKS / 2].map((count) => (
        <g key={count}>
          <line
            x1={plot.left}
            x2={right}
            y1={placeCount(frame, count)}
            y2={placeCount(frame, count)}
            className='stroke-foreground/15'
          />
          <text
            x={plot.left - 5}
            y={placeCount(frame, count)}
            dy='0.35em'
            textAnchor='end'
            className='fill-muted-foreground tabular-nums'
          >
            {count}
          </text>
        </g>
      ))}
      {gain ? <polygon points={gain} className='fill-signal/20' /> : null}
      {idleLine ? (
        <polyline
          points={idleLine}
          className='fill-none stroke-muted-foreground stroke-[1.5] [stroke-linejoin:round]'
        />
      ) : null}
      {alert ? (
        <line
          x1={plot.left}
          x2={grip.x}
          y1={alert.y}
          y2={alert.y}
          className='stroke-foreground stroke-[1.5] [stroke-dasharray:5_4]'
        />
      ) : null}
      <line
        x1={plot.left}
        x2={right}
        y1={plot.bottom}
        y2={plot.bottom}
        className='stroke-foreground/50'
      />
      {flags.map((flag) => (
        <DriftMonitorFlag key={flag.week} flag={flag} y={plot.bottom} />
      ))}
      <line
        x1={tip.x}
        x2={tip.x}
        y1={tip.y}
        y2={frame.tab.top}
        className='stroke-signal/60'
      />
      {idleName ? (
        // An outline where the line of the week would cross the word.
        <text
          {...idleName}
          textAnchor='end'
          className={cn(
            'fill-foreground',
            tip.x < idleName.x && 'stroke-card stroke-4 [paint-order:stroke]',
          )}
        >
          {captions.idle}
        </text>
      ) : null}
      <polyline
        points={line}
        className='fill-none stroke-signal stroke-[2.5] [stroke-linecap:round] [stroke-linejoin:round]'
      />
      <circle
        cx={tip.x}
        cy={tip.y}
        r={4.5}
        className='fill-signal stroke-card stroke-[1.5]'
      />
      {ticks.map(({ week, x }) => (
        <text
          key={week}
          x={x}
          y={frame.ticks.y}
          textAnchor='middle'
          className='fill-muted-foreground tabular-nums'
        >
          {week}
        </text>
      ))}
      {alert ? (
        <g transform={`translate(${grip.x} ${alert.y})`}>
          <text
            x={frame.width - grip.x}
            y={grip.wordY}
            textAnchor='end'
            className='fill-foreground stroke-card stroke-4 font-medium [paint-order:stroke]'
          >
            {captions.alert}
          </text>
          <circle r={grip.radius} className='fill-foreground' />
          <text
            dy='0.35em'
            textAnchor='middle'
            className='fill-background font-semibold tabular-nums'
          >
            {alert.level}
          </text>
        </g>
      ) : null}
    </>
  )
}
