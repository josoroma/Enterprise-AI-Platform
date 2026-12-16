import { motion } from 'motion/react'

import { ConfigScopePaper } from '@/components/labs/config-scope-paper'
import { ConfigScopePulse } from '@/components/labs/config-scope-pulse'
import { ConfigScopeRegion } from '@/components/labs/config-scope-region'
import { ConfigScopeRow } from '@/components/labs/config-scope-row'
import { ConfigScopeSeat } from '@/components/labs/config-scope-seat'
import { ConfigScopeWire } from '@/components/labs/config-scope-wire'
import { cn } from '@/lib/design/cn'
import { transitionsOf } from '@/lib/labs/config-scope/motion'
import type { Board, ScopeWords } from '@/lib/labs/config-scope/types'

type ConfigScopeDrawingProps = {
  board: Board
  words: ScopeWords
  description: string
  moves: number
  still: boolean
  className: string
}

/** Files, the sessions that load them and the lines between both. */
export const ConfigScopeDrawing = ({
  board: { frame, height, regions, head, rows, papers, wires, pulses, seats },
  words,
  description,
  moves,
  still,
  className,
}: ConfigScopeDrawingProps) => {
  const { fly, wire, arrive, leave } = transitionsOf(still)
  const hasMoved = moves > 0
  return (
    <svg
      role='group'
      aria-label={description}
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('h-auto w-full', className)}
    >
      {regions.map((region) => (
        <ConfigScopeRegion
          key={region.kind}
          region={region}
          title={words.regions[region.kind]}
          frame={frame}
        />
      ))}
      <text
        aria-hidden
        x={head.x}
        y={head.y + 16}
        fontSize={13}
        className='fill-foreground font-semibold'
      >
        {words.sessions}
      </text>
      {wires.map(({ id, branches }) => (
        <ConfigScopeWire
          key={id}
          branches={branches}
          hasMoved={hasMoved}
          transition={wire}
        />
      ))}
      {rows.map((row) => {
        const view = words.rows[row.id]
        return view ? (
          <ConfigScopeRow
            key={row.id}
            row={row}
            view={view}
            frame={frame}
            transition={fly}
          />
        ) : null
      })}
      {papers.map(({ id, number, isChosen, x, y }) => (
        <motion.g
          key={id}
          aria-hidden
          initial={false}
          animate={{ x, y }}
          transition={fly}
          className='pointer-events-none'
        >
          <ConfigScopePaper
            number={number}
            sheet={frame.sheet}
            fontSize={frame.fontSize}
            className={
              isChosen
                ? 'fill-signal stroke-signal'
                : 'fill-card stroke-foreground/60'
            }
            numberClassName={isChosen ? 'fill-background' : 'fill-foreground'}
          />
        </motion.g>
      ))}
      {seats.map((seat) => {
        const view = words.seats[seat.id]
        return view ? (
          <ConfigScopeSeat
            key={seat.id}
            seat={seat}
            view={view}
            frame={frame}
            transitions={{ arrive, leave }}
            hasMoved={hasMoved}
          />
        ) : null
      })}
      {still
        ? null
        : pulses.map((pulse) => (
            <ConfigScopePulse key={`${moves}-${pulse.id}`} pulse={pulse} />
          ))}
    </svg>
  )
}
