import { cn } from '@/lib/design/cn'
import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { FactRow, Frame } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerFactProps = { row: FactRow; frame: Frame }

/** A fact, and the arrow that takes it into the box. */
export const DecisionExplainerFact = ({
  row: { y, lines, isChanged },
  frame: { names, box },
}: DecisionExplainerFactProps) => (
  <g>
    <text textAnchor='end' className='fill-foreground'>
      {lines.map(({ text, value }, at) => (
        <tspan
          key={at}
          x={names}
          y={y + (at - (lines.length - 1) / 2) * DRAWING.leading}
          dy='0.35em'
        >
          {text}
          {value ? (
            <>
              {text ? ' ' : null}
              <tspan className={cn('font-bold', isChanged && 'fill-signal')}>
                {value}
              </tspan>
            </>
          ) : null}
        </tspan>
      ))}
    </text>
    <path
      d={`M${names + 5} ${y}H${box - 2}m-5-4.5 5 4.5-5 4.5`}
      fill='none'
      strokeLinecap='round'
      strokeLinejoin='round'
      className={cn(
        'transition-[stroke,stroke-width] duration-200',
        isChanged
          ? 'stroke-signal stroke-[2.5]'
          : 'stroke-foreground/60 stroke-[1.5]',
      )}
    />
  </g>
)
