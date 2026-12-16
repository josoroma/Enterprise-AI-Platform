import { cn } from '@/lib/design/cn'
import type { Board, Frame } from '@/lib/labs/tool-router/types'

type ToolRouterRuleProps = {
  frame: Frame
  rule: Board['rule']
  isPulling: boolean
}

/** What decides from above. It lights up while it pulls a cable. */
export const ToolRouterRule = ({
  frame: { width, fontSize, text },
  rule: { label, lines, isCode, height },
  isPulling,
}: ToolRouterRuleProps) => (
  <>
    <rect
      x={0.75}
      y={0.75}
      width={width - 1.5}
      height={height - 1.5}
      rx={10}
      strokeWidth={1.5}
      className={cn(
        'transition-colors',
        isPulling
          ? 'fill-signal/10 stroke-signal'
          : 'fill-secondary stroke-foreground/20',
      )}
    />
    <text
      x={text.x + 4}
      y={16}
      fontSize={fontSize}
      className={cn('fill-foreground font-semibold', isCode && 'font-mono')}
    >
      {label}
    </text>
    {lines.map((line, index) => (
      <text
        key={line}
        x={text.x + 4}
        y={32 + index * 15.5}
        fontSize={fontSize}
        className={cn('fill-foreground', isCode && 'font-mono')}
      >
        {line}
      </text>
    ))}
  </>
)
