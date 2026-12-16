import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/context-window/constants'

type ContextWindowPinProps = {
  letter: string
  radius: number
  /** A fact that did not get here. */
  isMissing?: boolean
}

/** The letter of a fact, around its center. */
export const ContextWindowPin = ({
  letter,
  radius,
  isMissing = false,
}: ContextWindowPinProps) => (
  <g>
    <circle r={radius + 1.5} className='fill-card' />
    <circle
      r={radius - 0.75}
      strokeWidth={1.5}
      className={cn(
        isMissing
          ? 'fill-card stroke-destructive [stroke-dasharray:3_2.5]'
          : 'fill-foreground stroke-foreground',
      )}
    />
    <text
      dy='0.35em'
      textAnchor='middle'
      className={cn(
        'font-mono font-semibold',
        SMALL_TEXT,
        isMissing ? 'fill-destructive' : 'fill-background',
      )}
    >
      {letter}
    </text>
  </g>
)
