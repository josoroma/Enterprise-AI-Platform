import { cn } from '@/lib/design/cn'

type MessageLoopLinesProps = {
  x: number
  /** The top of the first line. */
  y: number
  lines: readonly string[]
  size: number
  line: number
  className?: string
}

/** A text of several lines, which an SVG does not wrap. */
export const MessageLoopLines = ({
  x,
  y,
  lines,
  size,
  line,
  className,
}: MessageLoopLinesProps) => (
  <text fontSize={size} className={cn('fill-foreground', className)}>
    {lines.map((text, index) => (
      <tspan
        key={`${index} ${text}`}
        x={x}
        y={y + index * line + line / 2 + size * 0.35}
      >
        {text}
      </tspan>
    ))}
  </text>
)
