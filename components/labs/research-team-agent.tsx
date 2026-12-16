import type { KeyboardEvent } from 'react'

import { cn } from '@/lib/design/cn'
import { MARKS, SMALL_TEXT } from '@/lib/labs/research-team/constants'
import type { AgentView, Board, Point } from '@/lib/labs/research-team/types'

type ResearchTeamAgentProps = {
  board: Board
  place: Point
  index: number
  agent: AgentView
  canTouch: boolean
  onPress: (index: number) => void
  onKeyDown: (event: KeyboardEvent<SVGElement>, index: number) => void
}

/**
 * A subagent, which is also the way to choose who gets the next part. A ring
 * closes around it while it searches, and a check says it did its job.
 */
export const ResearchTeamAgent = ({
  board: { team, badge, fontSize },
  place: [x, y],
  index,
  agent: { letter, count, label, isChosen, hasParts, isOver, isDone, searched },
  canTouch,
  onPress,
  onKeyDown,
}: ResearchTeamAgentProps) => {
  const ring = 2 * Math.PI * (team.radius + 4)
  return (
    <g transform={`translate(${x} ${y})`}>
      {/* Wide enough for a finger, with the label inside. */}
      <rect
        x={-team.radius - 11}
        y={-team.radius - 8}
        width={2 * team.radius + 22}
        height={team.radius + team.label + 14}
        rx={14}
        {...(canTouch
          ? {
              role: 'radio',
              tabIndex: isChosen ? 0 : -1,
              'data-place': `agent-${index}`,
              'aria-label': label,
              'aria-checked': isChosen,
              onClick: () => onPress(index),
              onKeyDown: (event: KeyboardEvent<SVGElement>) =>
                onKeyDown(event, index),
            }
          : {})}
        className={cn(
          'peer fill-transparent outline-none',
          canTouch && 'cursor-pointer touch-manipulation',
        )}
      />
      <g aria-hidden className='pointer-events-none'>
        {isChosen ? (
          <circle
            r={team.radius + 4.5}
            className='fill-none stroke-signal stroke-[1.5]'
          />
        ) : null}
        <circle
          r={team.radius}
          strokeWidth={1.75}
          className={cn(
            'transition-colors duration-200',
            isChosen && 'fill-signal stroke-signal',
            !isChosen && hasParts && 'fill-card stroke-signal',
            !isChosen &&
              !hasParts &&
              'fill-card stroke-foreground/50 [stroke-dasharray:4_3]',
          )}
        />
        {searched === null ? null : (
          <circle
            r={team.radius + 4}
            transform='rotate(-90)'
            strokeWidth={3}
            strokeDasharray={`${(ring * searched).toFixed(1)} ${ring.toFixed(1)}`}
            className='fill-none stroke-signal'
          />
        )}
        <text
          textAnchor='middle'
          dy='0.36em'
          fontSize={team.radius * 0.9}
          className={cn(
            'font-mono font-semibold',
            isChosen ? 'fill-background' : 'fill-foreground',
          )}
        >
          {letter}
        </text>
        <text
          y={team.label}
          textAnchor='middle'
          fontSize={fontSize}
          className={cn(
            isOver && 'fill-destructive font-semibold',
            !isOver && (hasParts ? 'fill-foreground' : 'fill-muted-foreground'),
            SMALL_TEXT,
          )}
        >
          {count}
        </text>
        {isDone ? (
          <g
            transform={`translate(${team.radius * 0.8} ${-team.radius * 0.8})`}
          >
            <circle
              r={badge * 0.85}
              strokeWidth={1.5}
              className='fill-success stroke-card'
            />
            <path
              d={MARKS.check}
              strokeWidth={1.75}
              strokeLinecap='round'
              strokeLinejoin='round'
              className='fill-none stroke-background'
            />
          </g>
        ) : null}
      </g>
      <rect
        aria-hidden
        x={-team.radius - 11}
        y={-team.radius - 8}
        width={2 * team.radius + 22}
        height={team.radius + team.label + 14}
        rx={14}
        className='pointer-events-none fill-none stroke-signal stroke-[2.5] opacity-0 peer-focus-visible:opacity-100'
      />
    </g>
  )
}
