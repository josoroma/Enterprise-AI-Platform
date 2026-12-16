import { AgentLoopMark } from '@/components/labs/agent-loop-mark'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT, TOOL_MARKS } from '@/lib/labs/agent-loop/constants'
import type { ToolView, Track } from '@/lib/labs/agent-loop/types'
import { wrapLines } from '@/lib/labs/text'

type AgentLoopToolProps = {
  track: Track
  x: number
  /** How many letters a line of its name may have. */
  letters: number
  tool: ToolView
}

/** A tool at the end of its branch, with how its part went. */
export const AgentLoopTool = ({
  track: { tool: size, fontSize },
  x,
  letters,
  tool: { letter, name, state, cost, mark, isCalled },
}: AgentLoopToolProps) => {
  const isOff = state === 'off'
  const names = size.nameLine > 0 ? wrapLines(name, letters, 2) : []
  const badge = mark ? TOOL_MARKS[mark] : null
  return (
    <g transform={`translate(${x} ${size.y})`}>
      <circle
        r={size.radius}
        strokeWidth={isOff ? 1.5 : 2}
        className={cn(
          'transition-colors',
          isOff
            ? 'fill-none stroke-muted-foreground [stroke-dasharray:3_3]'
            : isCalled
              ? 'fill-signal stroke-signal'
              : mark === 'done'
                ? 'fill-card stroke-signal'
                : state === 'fails'
                  ? 'fill-card stroke-destructive'
                  : 'fill-card stroke-foreground',
        )}
      />
      <text
        y={5}
        textAnchor='middle'
        fontSize={14}
        className={cn(
          'font-mono font-medium',
          SMALL_TEXT,
          isOff
            ? 'fill-muted-foreground'
            : isCalled
              ? 'fill-background'
              : 'fill-foreground',
        )}
      >
        {letter}
      </text>
      {badge ? (
        <AgentLoopMark
          {...badge}
          x={size.radius * 0.8}
          y={-size.radius * 0.7}
        />
      ) : state === 'fails' ? (
        <AgentLoopMark
          x={size.radius * 0.8}
          y={-size.radius * 0.7}
          mark='cross'
          fill='fill-destructive'
        />
      ) : null}
      {names.map((line, index) => (
        <text
          key={line}
          y={size.noteY + index * size.nameLine}
          textAnchor='middle'
          fontSize={fontSize}
          className={cn(
            isOff ? 'fill-muted-foreground' : 'fill-foreground',
            SMALL_TEXT,
          )}
        >
          {line}
        </text>
      ))}
      {cost ? (
        <text
          y={size.noteY + names.length * size.nameLine}
          textAnchor='middle'
          fontSize={fontSize}
          className={cn('fill-muted-foreground', SMALL_TEXT)}
        >
          {cost}
        </text>
      ) : null}
    </g>
  )
}
