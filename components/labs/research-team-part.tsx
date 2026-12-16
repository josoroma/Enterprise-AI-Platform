import { motion, type Transition } from 'motion/react'
import type { KeyboardEvent } from 'react'

import { ResearchTeamBadge } from '@/components/labs/research-team-badge'
import { ResearchTeamDot } from '@/components/labs/research-team-dot'
import { cn } from '@/lib/design/cn'
import {
  NAME_CHARACTERS,
  NAME_LINES,
  SMALL_TEXT,
} from '@/lib/labs/research-team/constants'
import {
  centerOf,
  cornersOf,
  placeDots,
  roundShape,
} from '@/lib/labs/research-team/map'
import type { Board, PartView } from '@/lib/labs/research-team/types'
import { wrapLines } from '@/lib/labs/text'

type ResearchTeamPartProps = {
  /** Unique on the page, for the shape that cuts the fill. */
  id: string
  /** The id of the pattern over wasted work. */
  stripes: string
  board: Board
  index: number
  part: PartView
  canTouch: boolean
  isStop: boolean
  transition: Transition
  onPress: (index: number) => void
  onKeyDown: (event: KeyboardEvent<SVGElement>, index: number) => void
}

/**
 * A district of the map. It fills from the bottom as its sources arrive, and
 * stripes cover it when some of the work adds nothing.
 */
export const ResearchTeamPart = ({
  id,
  stripes,
  board,
  index,
  part: { name, tone, filled, owners, isOwn, isWaste, isAsked, dots, label },
  canTouch,
  isStop,
  transition,
  onPress,
  onKeyDown,
}: ResearchTeamPartProps) => {
  const corners = cornersOf(board, index)
  const shape = roundShape(corners, board.corner)
  const [x, y] = centerOf(corners)
  const [left = [0, 0], right = [0, 0]] = corners
  const heights = corners.map(([, height]) => height)
  const top = Math.min(...heights)
  const bottom = Math.max(...heights)
  const lines = wrapLines(name, NAME_CHARACTERS, NAME_LINES)
  const isFaint = tone === 'quiet' || tone === 'empty' || tone === 'open'
  return (
    <g>
      <clipPath id={`${id}-shape`}>
        <path d={shape} />
      </clipPath>
      <path
        d={shape}
        {...(canTouch
          ? {
              role: 'button',
              tabIndex: isStop ? 0 : -1,
              'data-place': `part-${index}`,
              'aria-label': label,
              'aria-pressed': isOwn,
              onClick: () => onPress(index),
              onKeyDown: (event: KeyboardEvent<SVGElement>) =>
                onKeyDown(event, index),
            }
          : {})}
        className={cn(
          'peer fill-card outline-none',
          canTouch && 'cursor-pointer touch-manipulation hover:fill-signal/10',
        )}
      />
      {/* Under the letters, which it would cross out. */}
      <path
        aria-hidden
        d={shape}
        className='pointer-events-none fill-none stroke-signal stroke-4 opacity-0 peer-focus-visible:opacity-100'
      />
      <g aria-hidden className='pointer-events-none'>
        <g clipPath={`url(#${id}-shape)`}>
          <motion.rect
            initial={false}
            animate={{
              attrY: bottom - filled * (bottom - top),
              height: filled * (bottom - top),
            }}
            transition={transition}
            x={board.map.x}
            width={board.map.width}
            className='fill-signal/20'
          />
          {isWaste ? (
            <rect
              x={board.map.x}
              y={board.map.y}
              width={board.map.width}
              height={board.map.height}
              fill={`url(#${stripes})`}
            />
          ) : null}
        </g>
        <path
          d={shape}
          className={cn(
            'fill-none transition-[stroke] duration-300',
            (isFaint || tone === 'needless') && 'stroke-foreground/40',
            (tone === 'empty' || tone === 'open') && '[stroke-dasharray:4_4]',
            tone === 'blamed' &&
              'stroke-destructive stroke-2 [stroke-dasharray:5_4]',
            (tone === 'planned' || tone === 'searched' || tone === 'asked') &&
              'stroke-signal stroke-[1.25]',
            isOwn && 'stroke-[2.5]',
          )}
        />
        {lines.map((line, at) => (
          <text
            key={line}
            x={x}
            y={y + (at - lines.length / 2) * board.line + board.fontSize * 0.6}
            textAnchor='middle'
            fontSize={board.fontSize}
            className={cn(
              'fill-foreground',
              (isOwn || isAsked) && 'font-semibold',
              SMALL_TEXT,
            )}
          >
            {line}
          </text>
        ))}
        {placeDots(board, dots).map(({ dot, dx }) => (
          <ResearchTeamDot
            key={dx}
            x={x + dx}
            y={y + board.dots.y}
            radius={board.dots.radius}
            dot={dot}
          />
        ))}
        {owners.map((letter, at) => (
          <ResearchTeamBadge
            key={letter}
            x={left[0] + board.badge + 3 + at * (board.badge * 2 - 2)}
            y={left[1] + 1}
            radius={board.badge}
            text={letter}
          />
        ))}
        {isAsked ? (
          <ResearchTeamBadge
            x={right[0] - board.badge - 3}
            y={right[1] + 1}
            radius={board.badge}
            text='?'
            isFilled
          />
        ) : null}
      </g>
    </g>
  )
}
