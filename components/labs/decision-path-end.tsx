import { cn } from '@/lib/design/cn'
import type { EndView, Frame } from '@/lib/labs/decision-path/types'

type DecisionPathEndProps = { end: EndView; frame: Frame }

export const DecisionPathEnd = ({
  end: { x, y, lines, box, look, marks },
  frame: { width, textGap, leading, mark },
}: DecisionPathEndProps) => {
  const square = mark * 1.1
  return (
    <g>
      <rect
        x={x}
        y={box.y}
        width={width - x - 1}
        height={box.height}
        rx={10}
        className={cn(
          'stroke-[1.75] transition-opacity duration-300',
          'fill-signal/10 stroke-signal',
          look === 'reached' ? 'opacity-100 delay-200' : 'opacity-0',
        )}
      />
      <rect
        x={x - square / 2}
        y={y - square / 2}
        width={square}
        height={square}
        rx={2}
        className={cn(
          'fill-card transition-colors duration-300',
          look === 'aside' ? 'stroke-foreground/40' : 'stroke-foreground/70',
        )}
      />
      {marks.map((place, index) => (
        <g key={index} transform={`translate(${place.x} ${place.y})`}>
          <circle r={mark} className='fill-success stroke-card' />
          <path
            d={`M${-mark * 0.45} ${mark * 0.05}l${mark * 0.32} ${mark * 0.35}l${mark * 0.58} ${-mark * 0.72}`}
            fill='none'
            strokeLinecap='round'
            strokeLinejoin='round'
            className='stroke-background stroke-[1.75]'
          />
        </g>
      ))}
      <text
        x={x + textGap}
        y={y - ((lines.length - 1) * leading) / 2}
        className={cn(
          'font-medium transition-[fill] duration-300',
          look === 'aside' ? 'fill-muted-foreground' : 'fill-foreground',
        )}
      >
        {lines.map((line, index) => (
          <tspan
            key={line}
            x={x + textGap}
            dy={index === 0 ? '0.35em' : leading}
          >
            {line}
          </tspan>
        ))}
      </text>
    </g>
  )
}
