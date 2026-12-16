import { cn } from '@/lib/design/cn'
import { DRAWING, MARKS } from '@/lib/labs/decision-explainer/constants'
import type { Drawing } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerSlipProps = {
  slip: Drawing['slip']
  isYes: boolean
  /** The box just answered, so the paper comes out of it. */
  isNew: boolean
}

export const DecisionExplainerSlip = ({
  slip: { x, y, path, text },
  isYes,
  isNew,
}: DecisionExplainerSlipProps) => {
  const middle = DRAWING.slip / 2
  return (
    <g transform={`translate(${x} ${y})`}>
      <g
        className={cn(
          'transition-[translate] duration-300 ease-out',
          isNew && 'starting:-translate-y-11',
        )}
      >
        <path
          d={path}
          strokeWidth={1.25}
          strokeLinejoin='round'
          className='fill-card stroke-foreground/60'
        />
        <circle
          cx={18}
          cy={middle}
          r={9}
          className={isYes ? 'fill-success' : 'fill-destructive'}
        />
        <path
          d={`M18 ${middle}${MARKS[isYes ? 'yes' : 'no']}`}
          fill='none'
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          className='stroke-card'
        />
        <text
          x={32}
          y={middle}
          dy='0.35em'
          className='fill-foreground text-[1.15em] font-semibold'
        >
          {text}
        </text>
      </g>
    </g>
  )
}
