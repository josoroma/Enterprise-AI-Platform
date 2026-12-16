import { cn } from '@/lib/design/cn'
import type { ChartPicture } from '@/lib/labs/cost-meter/types'

type CostMeterStripProps = { picture: ChartPicture; title: string }

/**
 * Under the axis, the volumes where each plan is the cheapest. It covers the
 * volume line, which would cross the names.
 */
export const CostMeterStrip = ({
  picture: {
    frame: { plot, strip },
    reigns,
  },
  title,
}: CostMeterStripProps) => {
  const top = plot.bottom + strip.gap
  return (
    <g>
      <text
        x={plot.left - 6}
        y={top + strip.height / 2}
        dy='0.35em'
        textAnchor='end'
        className='fill-muted-foreground'
      >
        {title}
      </text>
      <rect
        x={plot.left}
        y={plot.bottom + 0.5}
        width={plot.right - plot.left}
        height={strip.gap + strip.height}
        className='fill-card'
      />
      {reigns.map(({ id, x, width, letter, name, isTight, isHere }) => (
        <g key={id}>
          <rect
            x={x + 0.75}
            y={top}
            width={Math.max(width - 1.5, 0.5)}
            height={strip.height}
            rx={4}
            className={cn(
              'stroke-signal',
              isHere ? 'fill-signal/25' : 'fill-signal/5',
            )}
          />
          {letter ? (
            <text
              x={x + width / 2}
              y={top + strip.height / 2}
              dy='0.35em'
              textAnchor='middle'
              className='fill-foreground'
            >
              <tspan className='font-semibold'>{letter}</tspan>
              {name ? (
                <tspan
                  className={isTight ? 'hidden @[19rem]/lab:inline' : undefined}
                >
                  {` ${name}`}
                </tspan>
              ) : null}
            </text>
          ) : null}
        </g>
      ))}
    </g>
  )
}
