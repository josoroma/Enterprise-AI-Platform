import type { CSSProperties } from 'react'

import { cn } from '@/lib/design/cn'
import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { Guess } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerGuessProps = {
  guess: Guess
  at: number
  axis: number
  bar: number
  /** The color that fades from the least it can be to the most. */
  fade: string
}

export const DecisionExplainerGuess = ({
  guess: { y, side, sure, soft, isMissing, label },
  at,
  axis,
  bar,
  fade,
}: DecisionExplainerGuessProps) => (
  <g
    style={
      { '--delay': `${DRAWING.doors + at * DRAWING.beat}s` } as CSSProperties
    }
    className='transition-opacity delay-(--delay) duration-300 motion-reduce:delay-0 starting:opacity-0'
  >
    <g transform={`translate(${axis} ${y - bar / 2 + 1}) scale(${side} 1)`}>
      <rect
        width={sure}
        height={bar - 2}
        strokeWidth={1.5}
        strokeDasharray='4 3'
        className={cn(
          'transition-[width] duration-200 ease-out',
          isMissing
            ? 'fill-signal/20 stroke-signal'
            : side === 1
              ? 'fill-signal'
              : 'fill-muted-foreground',
        )}
      />
      <rect
        x={sure - 0.5}
        width={soft}
        height={bar - 2}
        fill={fade}
        fillOpacity={isMissing ? 0.45 : 1}
        className='transition-[x,width] duration-200 ease-out'
      />
    </g>
    <text
      x={label.x}
      y={label.y}
      dy='0.35em'
      textAnchor={label.isBefore ? 'end' : 'start'}
    >
      {label.text}
    </text>
  </g>
)
