import { motion, type Transition } from 'motion/react'

import { ContextWindowBlocks } from '@/components/labs/context-window-blocks'
import { cn } from '@/lib/design/cn'
import { CROSS, SMALL_TEXT } from '@/lib/labs/context-window/constants'
import type { Frame, RowPlace } from '@/lib/labs/context-window/types'

type ContextWindowRowProps = {
  frame: Frame
  row: RowPlace
  canMove: boolean
  transition: Transition
}

/** One request. It comes down from the row above, because it carries it again. */
export const ContextWindowRow = ({
  frame,
  row: { number, title, y, isSent, isCurrent, blocks, over, ghost, note },
  canMove,
  transition,
}: ContextWindowRowProps) => {
  const { left, line, bar, titleX } = frame
  const middle = bar / 2
  return (
    <g transform={`translate(0 ${y})`}>
      <circle
        cx={frame.number.x}
        cy={middle}
        r={frame.number.radius - 0.75}
        strokeWidth={1.5}
        className={cn(
          'transition-colors',
          over
            ? 'fill-destructive stroke-destructive'
            : isCurrent
              ? 'fill-signal stroke-signal'
              : 'fill-card stroke-foreground/30',
        )}
      />
      <text
        x={frame.number.x}
        y={middle}
        dy='0.35em'
        textAnchor='middle'
        className={cn(
          'font-medium',
          SMALL_TEXT,
          over || isCurrent
            ? 'fill-background'
            : isSent
              ? 'fill-foreground'
              : 'fill-muted-foreground',
        )}
      >
        {number}
      </text>
      {titleX === null ? null : (
        <text
          x={titleX}
          y={middle}
          dy='0.35em'
          className={
            isCurrent ? 'fill-foreground font-medium' : 'fill-muted-foreground'
          }
        >
          {title}
        </text>
      )}
      <rect
        x={left}
        width={line - left}
        height={bar}
        rx={3}
        className='fill-foreground/5'
      />
      {isSent ? (
        <motion.g
          initial={canMove ? { y: -frame.pitch, opacity: 0.4 } : false}
          animate={{ y: 0, opacity: 1 }}
          transition={transition}
        >
          {ghost && ghost.width > 0 ? (
            <g>
              <rect
                x={ghost.x + 1}
                y={0.75}
                width={Math.max(ghost.width - 2, 0)}
                height={bar - 1.5}
                rx={2}
                className='fill-none stroke-foreground/60 [stroke-dasharray:3_3]'
              />
              <text
                x={ghost.textX}
                y={middle}
                dy='0.35em'
                textAnchor={ghost.isInside ? 'middle' : 'start'}
                className={cn(
                  'fill-foreground font-medium',
                  SMALL_TEXT,
                  ghost.isCommand && 'font-mono',
                )}
              >
                {ghost.text}
              </text>
            </g>
          ) : null}
          <ContextWindowBlocks
            blocks={blocks.filter(({ kind }) => kind !== 'kept')}
            height={bar}
            canMove={canMove}
            transition={transition}
          />
          {note ? (
            <text
              x={note.x}
              y={middle}
              dy='0.35em'
              className='fill-background font-medium @max-[19rem]:hidden'
            >
              {note.text}
            </text>
          ) : null}
          {over ? (
            <g>
              <rect
                x={over.x}
                width={over.width}
                height={bar}
                className='fill-destructive'
              />
              <path
                d={`M${over.x + over.width / 2} ${middle}${CROSS}`}
                strokeWidth={2}
                strokeLinecap='round'
                className='fill-none stroke-background'
              />
            </g>
          ) : null}
        </motion.g>
      ) : null}
      {isCurrent ? (
        <rect
          x={left - 2}
          y={-2}
          width={line - left + 2}
          height={bar + 4}
          rx={4}
          strokeWidth={1.5}
          className={cn(
            'fill-none',
            over ? 'stroke-destructive' : 'stroke-foreground',
          )}
        />
      ) : null}
    </g>
  )
}
