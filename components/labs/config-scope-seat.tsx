import { motion } from 'motion/react'

import { ConfigScopeMark } from '@/components/labs/config-scope-mark'
import { cn } from '@/lib/design/cn'
import { CHECK_PATH, PROMPT_PATH } from '@/lib/labs/config-scope/constants'
import type { Frame, Seat, SeatView } from '@/lib/labs/config-scope/types'

type ConfigScopeSeatProps = {
  seat: Seat
  view: SeatView
  frame: Frame
  /** For what comes in, and for what was never on its way. */
  transitions: { arrive: object; leave: object }
  hasMoved: boolean
}

/** A Claude Code session, with the cards it has and the ones it misses. */
export const ConfigScopeSeat = ({
  seat,
  view: { name, isCode, note, isNoteCode },
  frame,
  transitions,
  hasMoved,
}: ConfigScopeSeatProps) => {
  const middle = seat.y + seat.height / 2
  const textX = seat.x + frame.row.indent
  const isDrawnPrompt = frame.row.indent > 12
  return (
    <g aria-hidden>
      <rect
        x={seat.x}
        y={seat.y}
        width={seat.width}
        height={seat.height}
        rx={10}
        strokeWidth={1.5}
        className={cn(
          'fill-card transition-[stroke] duration-300',
          seat.isGood ? 'stroke-success' : 'stroke-foreground/45',
        )}
      />
      {isDrawnPrompt ? (
        <path
          d={seat.isGood ? CHECK_PATH : PROMPT_PATH}
          transform={`translate(${seat.x + 11} ${middle - 7.5}) scale(${seat.isGood ? 1.4 : 1})`}
          strokeWidth={seat.isGood ? 1.6 : 2}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={cn(
            'fill-none',
            seat.isGood ? 'stroke-success' : 'stroke-foreground/60',
          )}
        />
      ) : null}
      <text
        x={textX}
        y={middle - 3}
        fontSize={isCode ? frame.fontSize : frame.nameSize}
        className={cn(
          'fill-foreground',
          isCode ? 'font-mono font-medium' : 'font-semibold',
        )}
      >
        {name}
      </text>
      <text
        x={textX}
        y={middle + 13.5}
        fontSize={frame.fontSize}
        className={cn('fill-muted-foreground', isNoteCode && 'font-mono')}
      >
        {note}
      </text>
      {seat.bar.map(({ id, x, y, width, height, isExtra }) => (
        <motion.rect
          key={id}
          y={y}
          height={height}
          rx={1.5}
          initial={false}
          animate={{ x, width }}
          transition={transitions.arrive}
          className={
            isExtra
              ? 'fill-destructive/25 stroke-destructive'
              : 'fill-success stroke-success'
          }
        />
      ))}
      {seat.marks.map(({ id, number, arrival, x, y }) => (
        <g key={id} transform={`translate(${x} ${y})`}>
          <motion.g
            key={arrival}
            initial={hasMoved ? { opacity: 0, scale: 0.4 } : false}
            animate={{ opacity: 1, scale: 1 }}
            transition={
              arrival === 'missing' || arrival === 'none'
                ? transitions.leave
                : transitions.arrive
            }
          >
            <ConfigScopeMark
              number={number}
              arrival={arrival}
              sheet={frame.sheet}
              fontSize={frame.fontSize}
            />
          </motion.g>
        </g>
      ))}
    </g>
  )
}
