import type { CSSProperties } from 'react'

import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { Frame, Step } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerStepProps = { step: Step; at: number; frame: Frame }

/**
 * A bar with a point that says which way it goes. The outer groups move when
 * a fact changes, and the inner one grows once, when the box opens.
 */
export const DecisionExplainerStep = ({
  step: { y, x, width, side, missing, end },
  at,
  frame: { bar, row },
}: DecisionExplainerStepProps) => {
  const half = bar / 2
  const body = Math.max(0, width - DRAWING.tip)
  return (
    <g
      style={
        { '--delay': `${DRAWING.doors + at * DRAWING.beat}s` } as CSSProperties
      }
    >
      <g
        style={{ transform: `translate(${end}px, ${y}px)` }}
        className='transition-transform duration-200 ease-out'
      >
        <path
          d={`M0 ${-half}V${row - half}`}
          className='stroke-foreground/60 transition-opacity delay-(--delay) duration-200 motion-reduce:delay-0 starting:opacity-0'
        />
      </g>
      <g
        style={{ transform: `translate(${x}px, ${y}px)` }}
        className='transition-transform duration-200 ease-out'
      >
        <g className='transition-[scale] delay-(--delay) duration-200 ease-out motion-reduce:delay-0 starting:scale-x-0'>
          <rect
            y={-half}
            width={missing}
            height={bar}
            strokeWidth={1.5}
            strokeDasharray='4 3'
            className='fill-signal/10 stroke-signal transition-[width] duration-200 ease-out'
          />
          <g
            transform={`scale(${side} 1)`}
            className={side === 1 ? 'fill-signal' : 'fill-muted-foreground'}
          >
            <rect
              y={-half}
              width={body}
              height={bar}
              className='transition-[width] duration-200 ease-out'
            />
            <path
              d={`M-.5 ${-half}H0L${DRAWING.tip} 0 0 ${half}H-.5Z`}
              style={{
                transform: `translateX(${body}px) scaleX(${Math.min(1, width / DRAWING.tip)})`,
              }}
              className='transition-transform duration-200 ease-out'
            />
          </g>
        </g>
      </g>
    </g>
  )
}
