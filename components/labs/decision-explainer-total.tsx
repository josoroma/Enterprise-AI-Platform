import type { CSSProperties } from 'react'

import { cn } from '@/lib/design/cn'
import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { Staircase } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerTotalProps = {
  total: Staircase['total']
  /** Its turn, after every bar. */
  at: number
  bar: number
}

/** The sum as one bar from zero, and how much it needs to be enough. */
export const DecisionExplainerTotal = ({
  total: { y, x, width, label, isInside, short },
  at,
  bar,
}: DecisionExplainerTotalProps) => {
  const under = y + bar / 2 + 5
  return (
    <g
      style={
        { '--delay': `${DRAWING.doors + at * DRAWING.beat}s` } as CSSProperties
      }
      className='transition-opacity delay-(--delay) duration-200 motion-reduce:delay-0 starting:opacity-0'
    >
      <rect
        x={x}
        y={y - bar / 2 - 1}
        width={width}
        height={bar + 2}
        className='fill-foreground transition-[x,width] duration-200 ease-out'
      />
      <text
        x={label.x}
        y={y}
        dy='0.35em'
        className={cn(
          'font-bold forced-color-adjust-none',
          isInside ? 'fill-card' : 'fill-foreground',
        )}
      >
        {label.text}
      </text>
      {short ? (
        <>
          <path
            d={`M${short.from} ${under}v5H${short.to}v-5`}
            fill='none'
            strokeWidth={1.5}
            className='stroke-foreground'
          />
          <text
            x={short.label.x}
            y={under + 17}
            textAnchor='middle'
            className='fill-foreground'
          >
            {short.label.text}
          </text>
        </>
      ) : null}
    </g>
  )
}
