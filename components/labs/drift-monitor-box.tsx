import { cn } from '@/lib/design/cn'
import type {
  DriftCaptions,
  DriftPicture,
} from '@/lib/labs/drift-monitor/types'
import { tabPath } from '@/lib/labs/drift-monitor/utils'

type DriftMonitorBoxProps = { picture: DriftPicture; captions: DriftCaptions }

/** One week opened: what the model expects in each place, and its five days. */
export const DriftMonitorBox = ({
  picture: { frame, tabX, week, places },
  captions,
}: DriftMonitorBoxProps) => {
  const { box, tab, dots } = frame
  const right = frame.places.right - 4
  return (
    <>
      <rect
        x={1}
        y={box.top}
        width={frame.width - 2}
        height={box.bottom - box.top}
        rx={box.radius}
        className='fill-card stroke-foreground/50'
      />
      <g transform={`translate(${tabX} 0)`}>
        <path d={tabPath(frame)} className='fill-card stroke-foreground/50' />
        <text
          y={tab.textY}
          textAnchor='middle'
          className='fill-foreground font-semibold tabular-nums'
        >
          {week}
        </text>
      </g>
      <text
        x={frame.places.left + 4}
        y={box.titleY}
        className='fill-foreground font-medium tabular-nums'
      >
        {captions.week}
      </text>
      <text
        x={right - 11}
        y={box.titleY}
        textAnchor='end'
        className='fill-muted-foreground'
      >
        {captions.demand}
      </text>
      <path
        d={`M${right - 4} ${box.titleY}v-9m-3.5 3.5l3.5 -3.5l3.5 3.5`}
        className='fill-none stroke-muted-foreground stroke-[1.5] [stroke-linecap:round] [stroke-linejoin:round]'
      />
      {places.map(({ id, band, days }) => (
        <g key={id}>
          <rect {...band} rx={4} className='fill-signal/20 stroke-signal/70' />
          {days.map(({ x, y, isGood }) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r={dots.radius}
              className={cn(
                isGood
                  ? 'fill-foreground stroke-foreground'
                  : 'fill-card stroke-destructive stroke-[1.5]',
              )}
            />
          ))}
        </g>
      ))}
    </>
  )
}
