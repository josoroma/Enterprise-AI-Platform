import { ValueCalculatorBuilding } from '@/components/labs/value-calculator-building'
import { cn } from '@/lib/design/cn'
import type { Plot } from '@/lib/labs/value-calculator/types'

type ValueCalculatorPlotProps = { plot: Plot; className?: string }

export const ValueCalculatorPlot = ({
  plot: { frame, height, ground, rungs, buildings },
  className,
}: ValueCalculatorPlotProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${height}`}
    fontSize={frame.fontSize}
    className={cn('w-full tabular-nums', className)}
  >
    {rungs.map(({ price, y, label }) => (
      <g
        key={price}
        style={{ transform: `translateY(${y}px)` }}
        className='transition-transform duration-200 ease-out'
      >
        <path
          d={`M${frame.width * frame.labels} 0H${frame.width}`}
          className='stroke-foreground/15'
        />
        <text
          x={frame.width * frame.labels - 8}
          textAnchor='end'
          dominantBaseline='central'
          className='fill-muted-foreground'
        >
          {label}
        </text>
      </g>
    ))}
    {buildings.map((building) => (
      <ValueCalculatorBuilding key={building.id} building={building} />
    ))}
    <path
      d={`M${frame.width * frame.labels} ${ground + 0.75}H${frame.width}`}
      strokeWidth={1.5}
      className='stroke-foreground/50'
    />
  </svg>
)
