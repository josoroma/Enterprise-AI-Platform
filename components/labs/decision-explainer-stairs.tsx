import type { CSSProperties } from 'react'

import { DecisionExplainerStep } from '@/components/labs/decision-explainer-step'
import { DecisionExplainerTotal } from '@/components/labs/decision-explainer-total'
import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { Frame, Staircase } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerStairsProps = { staircase: Staircase; frame: Frame }

/** Every fact starts where the one before it ended, down to the total. */
export const DecisionExplainerStairs = ({
  staircase: { steps, zero, threshold, total },
  frame,
}: DecisionExplainerStairsProps) => {
  const { header } = DRAWING
  return (
    <g>
      <path
        d={`M${zero} ${header}V${total.y + frame.bar / 2 + 3}`}
        className='stroke-foreground/25'
      />
      {/* Behind the bars, so it never cuts one. */}
      <path
        d={`M${threshold.x} ${header - 4}V${total.y + frame.bar / 2 + 10}`}
        strokeWidth={1.75}
        strokeDasharray='5 3'
        className='stroke-foreground'
      />
      <text
        x={threshold.label.x}
        y={header - 10}
        textAnchor='middle'
        className='fill-foreground font-medium'
      >
        {threshold.label.text}
      </text>
      {steps.map((step, at) => (
        <DecisionExplainerStep
          key={step.id}
          step={step}
          at={at}
          frame={frame}
        />
      ))}
      <DecisionExplainerTotal total={total} at={steps.length} bar={frame.bar} />
      {steps.map(({ id, y, label }, at) => (
        <g
          key={id}
          style={
            {
              '--delay': `${DRAWING.doors + (at + 1) * DRAWING.beat}s`,
              transform: `translate(${label.x}px, ${y}px)`,
            } as CSSProperties
          }
          className='transition-transform duration-200 ease-out'
        >
          <g className='transition-opacity delay-(--delay) duration-200 motion-reduce:delay-0 starting:opacity-0'>
            <rect
              x={(label.isBefore ? -label.width : 0) - 2}
              y={-8}
              width={label.width + 4}
              height={16}
              className='fill-card'
            />
            <text
              dy='0.35em'
              textAnchor={label.isBefore ? 'end' : 'start'}
              className='fill-foreground font-semibold'
            >
              {label.text}
            </text>
          </g>
        </g>
      ))}
    </g>
  )
}
