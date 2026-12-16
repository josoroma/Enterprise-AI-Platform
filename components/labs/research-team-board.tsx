import type { Transition } from 'motion/react'
import { type KeyboardEvent, useId } from 'react'

import { ResearchTeamAgent } from '@/components/labs/research-team-agent'
import { ResearchTeamBadge } from '@/components/labs/research-team-badge'
import { ResearchTeamHub } from '@/components/labs/research-team-hub'
import { ResearchTeamPart } from '@/components/labs/research-team-part'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  RESEARCH_TEAM_TEXT,
  SMALL_TEXT,
} from '@/lib/labs/research-team/constants'
import { flightsAt, gateOf, placeTeam } from '@/lib/labs/research-team/map'
import type { Board, TeamDrawing } from '@/lib/labs/research-team/types'

type ResearchTeamBoardProps = {
  board: Board
  drawing: TeamDrawing
  locale: Locale
  /** The part Tab lands on. */
  stop: number
  transition: Transition
  className?: string
  onPartPress: (index: number) => void
  onPartKeyDown: (event: KeyboardEvent<SVGElement>, index: number) => void
  onAgentPress: (index: number) => void
  onAgentKeyDown: (event: KeyboardEvent<SVGElement>, index: number) => void
}

/** The topic, the coordinator and the team, at one size. */
export const ResearchTeamBoard = ({
  board,
  drawing,
  locale,
  stop,
  transition,
  className,
  onPartPress,
  onPartKeyDown,
  onAgentPress,
  onAgentKeyDown,
}: ResearchTeamBoardProps) => {
  const id = useId()
  const { parts, agents, canTouch } = drawing
  const team = placeTeam(board, agents.length)
  const [gateX, gateY] = gateOf(board)
  return (
    <svg
      role={canTouch ? 'group' : 'img'}
      aria-label={drawing.description}
      viewBox={`0 0 ${board.width} ${board.height}`}
      className={cn('w-full select-none', className)}
    >
      <defs>
        <pattern
          id={`${id}-stripes`}
          width={7}
          height={7}
          patternUnits='userSpaceOnUse'
          patternTransform='rotate(45)'
        >
          <path d='M0 0V7' strokeWidth={3} className='stroke-destructive/25' />
        </pattern>
      </defs>
      <text
        aria-hidden
        {...board.title}
        className={cn('fill-foreground font-semibold', SMALL_TEXT)}
      >
        {drawing.topic}
      </text>
      <path
        d={[
          `M${gateX} ${gateY}L${board.hub.x} ${board.hub.y}`,
          ...team.map(([x, y]) => `M${board.hub.x} ${board.hub.y}L${x} ${y}`),
        ].join('')}
        strokeWidth={1.5}
        className='fill-none stroke-foreground/40'
      />
      <g
        {...(canTouch
          ? { role: 'toolbar', 'aria-label': RESEARCH_TEAM_TEXT.map[locale] }
          : {})}
      >
        {parts.map((part, index) => (
          <ResearchTeamPart
            key={part.id}
            id={`${id}-${index}`}
            stripes={`${id}-stripes`}
            board={board}
            index={index}
            part={part}
            canTouch={canTouch}
            isStop={index === stop}
            transition={transition}
            onPress={onPartPress}
            onKeyDown={onPartKeyDown}
          />
        ))}
      </g>
      {/* Below the coordinator and the team, so it goes in and comes out. */}
      <g aria-hidden className='pointer-events-none'>
        {flightsAt(board, drawing).map(({ key, letter, x, y }) => (
          <ResearchTeamBadge
            key={key}
            x={x}
            y={y}
            radius={board.badge}
            text={letter}
            isFilled
          />
        ))}
      </g>
      <ResearchTeamHub
        board={board}
        name={RESEARCH_TEAM_TEXT.coordinator[locale]}
        drawing={drawing}
      />
      <g
        {...(canTouch
          ? {
              role: 'radiogroup',
              'aria-label': RESEARCH_TEAM_TEXT.team[locale],
            }
          : {})}
      >
        {agents.map((agent, index) => {
          const place = team[index]
          return place ? (
            <ResearchTeamAgent
              key={agent.letter}
              board={board}
              place={place}
              index={index}
              agent={agent}
              canTouch={canTouch}
              onPress={onAgentPress}
              onKeyDown={onAgentKeyDown}
            />
          ) : null
        })}
      </g>
    </svg>
  )
}
