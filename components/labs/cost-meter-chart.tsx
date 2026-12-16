import { CostMeterBadge } from '@/components/labs/cost-meter-badge'
import { CostMeterClock } from '@/components/labs/cost-meter-clock'
import { CostMeterStrip } from '@/components/labs/cost-meter-strip'
import { cn } from '@/lib/design/cn'
import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import type { ChartCaptions, ChartPicture } from '@/lib/labs/cost-meter/types'

type CostMeterChartProps = {
  locale: Locale
  picture: ChartPicture
  captions: ChartCaptions
  className: string
}

/** A line for each plan, and over them the lowest one at every volume. */
export const CostMeterChart = ({
  locale,
  picture,
  captions,
  className,
}: CostMeterChartProps) => {
  const { frame, lines, cursor } = picture
  const { plot, volume, cost, badge } = frame
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      className={cn('h-auto w-full select-none', className)}
    >
      {picture.yTicks.map(({ value, y }) => (
        <text
          key={value}
          x={plot.left - 6}
          y={y}
          dy='0.35em'
          textAnchor='end'
          className='fill-muted-foreground tabular-nums'
        >
          {formatNumber(value, locale)}
        </text>
      ))}
      <polygon points={picture.ground} className='fill-signal/10' />
      <path
        d={`M${plot.left} ${plot.top}V${plot.bottom}H${plot.right}`}
        className='fill-none stroke-foreground/50'
      />
      {lines.map(({ id, points, dash, isLate }) => (
        <polyline
          key={id}
          points={points}
          strokeDasharray={dash}
          className={cn(
            'fill-none stroke-[1.75] [stroke-linejoin:round]',
            isLate ? 'stroke-muted-foreground' : 'stroke-foreground/75',
          )}
        />
      ))}
      <polyline
        points={picture.floor}
        className='fill-none stroke-signal stroke-[4.5] [stroke-linejoin:round]'
      />
      {picture.crossings.map(({ x, y }) => (
        <g key={x}>
          <line
            x1={x}
            x2={x}
            y1={y}
            y2={plot.bottom}
            className='stroke-foreground/60 [stroke-dasharray:2_3]'
          />
          <circle
            cx={x}
            cy={y}
            r={7}
            className='fill-card stroke-foreground stroke-2'
          />
        </g>
      ))}
      {lines.map(({ id, clock }) =>
        clock ? (
          <CostMeterClock key={id} {...clock} radius={badge.radius - 2} />
        ) : null,
      )}
      <path
        d={`M${cursor.x} ${cursor.y}H${cost.width}`}
        className='fill-none stroke-signal stroke-[1.25] [stroke-dasharray:3_3]'
      />
      <line
        x1={cursor.x}
        x2={cursor.x}
        y1={plot.top - 4}
        y2={volume.y}
        className='stroke-signal stroke-2'
      />
      <CostMeterStrip picture={picture} title={captions.wins} />
      {lines.map(({ id, dot, isCheapest, isLate }) =>
        dot && !isCheapest ? (
          <circle
            key={id}
            cx={dot.x}
            cy={dot.y}
            r={3.5}
            className={cn(
              'stroke-card',
              isLate ? 'fill-muted-foreground' : 'fill-foreground',
            )}
          />
        ) : null,
      )}
      <circle
        cx={cursor.x}
        cy={cursor.y}
        r={5.5}
        className='fill-signal stroke-card stroke-[1.5]'
      />
      {lines.map(({ id, badge: spot, letter, isCheapest, isLate }) => (
        <g key={id} transform={`translate(${spot.x} ${spot.y})`}>
          <CostMeterBadge
            letter={letter}
            radius={badge.radius}
            isCheapest={isCheapest}
            isLate={isLate}
          />
        </g>
      ))}
      <rect
        x={0.75}
        y={cursor.costY - cost.height / 2}
        width={cost.width - 1.5}
        height={cost.height}
        rx={cost.height / 2}
        className='fill-card stroke-signal stroke-[1.5]'
      />
      <text
        x={cost.width / 2}
        y={cursor.costY}
        dy='0.35em'
        textAnchor='middle'
        className='fill-foreground font-semibold tabular-nums'
      >
        {captions.cost}
      </text>
      {picture.xTicks.map(({ value, x }) => (
        <text
          key={value}
          x={x}
          y={volume.y}
          dy='0.35em'
          textAnchor='middle'
          className='fill-muted-foreground tabular-nums'
        >
          {formatNumber(value, locale)}
        </text>
      ))}
      <g transform={`translate(${cursor.volumeX} ${volume.y})`}>
        <rect
          x={-volume.width / 2}
          y={-volume.height / 2}
          width={volume.width}
          height={volume.height}
          rx={volume.height / 2}
          className='fill-signal'
        />
        <rect
          x={-volume.width / 2 - 3.5}
          y={-volume.height / 2 - 3.5}
          width={volume.width + 7}
          height={volume.height + 7}
          rx={volume.height / 2 + 3.5}
          className='fill-none stroke-2 group-has-[[role=slider]:focus-visible]/drawing:stroke-signal'
        />
        <text
          dy='0.35em'
          textAnchor='middle'
          className='fill-background font-semibold tabular-nums'
        >
          {captions.here}
        </text>
      </g>
      <text
        x={(plot.left + plot.right) / 2}
        y={frame.xTitleY}
        textAnchor='middle'
        className='fill-foreground font-medium'
      >
        {captions.volume}
      </text>
    </svg>
  )
}
