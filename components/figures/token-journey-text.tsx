import { cn } from '@/lib/design/cn'
import type { TextMark } from '@/lib/labs/token-journey/types'

type TokenJourneyTextProps = { mark: TextMark; className?: string }

export const TokenJourneyText = ({
  mark: { text, x, y, size, anchor, font },
  className,
}: TokenJourneyTextProps) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    textAnchor={anchor}
    className={cn(font === 'mono' ? 'font-mono' : 'font-sans', className)}
  >
    {text}
  </text>
)
