import { cn } from '@/lib/design/cn'
import { PART_STYLES, PARTS } from '@/lib/labs/value-calculator/constants'
import type { Building } from '@/lib/labs/value-calculator/types'

type ValueCalculatorBuildingProps = { building: Building }

/** Labels move as a group, because the place of a text has no transition. */
export const ValueCalculatorBuilding = ({
  building: { parts, saved, average, left, share },
}: ValueCalculatorBuildingProps) => (
  <g>
    <rect
      {...saved}
      strokeDasharray='3 3'
      className='fill-card stroke-foreground/50 transition-[x,y,width,height] duration-200 ease-out'
    />
    {PARTS.map((id) => (
      <rect
        key={id}
        {...parts[id]}
        className={cn(
          'transition-[x,y,width,height] duration-200 ease-out',
          PART_STYLES[id],
        )}
      />
    ))}
    <g
      fill='none'
      strokeWidth={1.75}
      strokeDasharray='5 2.5'
      style={{ transform: `translateY(${average.y}px)` }}
      className='transition-transform duration-200 ease-out'
    >
      <path d={average.outside} className='stroke-foreground' />
      <path d={average.inside} className='stroke-card' />
    </g>
    {share.check ? (
      <path
        d={share.check}
        fill='none'
        strokeWidth={2.25}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='stroke-success'
      />
    ) : null}
    {share.label ? (
      <text
        x={share.label.x}
        y={share.label.y}
        textAnchor='middle'
        className='fill-foreground'
      >
        {share.label.text}
      </text>
    ) : null}
    {left ? (
      <g
        style={{ transform: `translate(${left.x}px, ${left.y}px)` }}
        className='transition-transform duration-200 ease-out'
      >
        <text textAnchor='middle' className='fill-foreground font-semibold'>
          {left.text}
        </text>
      </g>
    ) : null}
  </g>
)
