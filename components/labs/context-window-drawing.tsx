import { motion, type Transition } from 'motion/react'

import { ContextWindowApart } from '@/components/labs/context-window-apart'
import { ContextWindowEnd } from '@/components/labs/context-window-end'
import { ContextWindowKept } from '@/components/labs/context-window-kept'
import { ContextWindowPin } from '@/components/labs/context-window-pin'
import { ContextWindowRow } from '@/components/labs/context-window-row'
import { ContextWindowThread } from '@/components/labs/context-window-thread'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/context-window/constants'
import type { WindowDrawing } from '@/lib/labs/context-window/types'

type ContextWindowDrawingProps = {
  drawing: WindowDrawing
  canMove: boolean
  transition: Transition
  className?: string
}

/**
 * Every request of the job under the one before it, all at the same scale, and
 * the facts that go down through them.
 */
export const ContextWindowDrawing = ({
  drawing: { frame, height, limit, rows, threads, apart },
  canMove,
  transition,
  className,
}: ContextWindowDrawingProps) => {
  const last = rows.at(-1)
  const bottom = (last?.y ?? 0) + frame.bar + 4
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      fontSize={frame.fontSize}
      className={cn('block h-auto w-full', className)}
    >
      <text
        x={frame.line}
        y={frame.top - 11}
        textAnchor='end'
        className={cn('fill-foreground', SMALL_TEXT)}
      >
        {limit}
      </text>
      {rows.map((row) => (
        <ContextWindowRow
          key={row.id}
          frame={frame}
          row={row}
          canMove={canMove}
          transition={transition}
        />
      ))}
      <path
        d={`M${frame.line} ${frame.top - 7}V${bottom}`}
        strokeWidth={2}
        className='stroke-foreground'
      />
      {apart ? (
        <ContextWindowApart
          frame={frame}
          apart={apart}
          canMove={canMove}
          transition={transition}
        />
      ) : null}
      {threads.map((thread) => (
        <ContextWindowThread
          key={thread.id}
          thread={thread}
          transition={transition}
        />
      ))}
      {threads.map(({ id, end }) => (
        <ContextWindowEnd key={id} end={end} transition={transition} />
      ))}
      {rows
        .filter(({ isSent }) => isSent)
        .map((row) => (
          <ContextWindowKept
            key={row.id}
            frame={frame}
            row={row}
            canMove={canMove}
            transition={transition}
          />
        ))}
      {threads.map(({ id, letter, pin }) => (
        <motion.g
          key={id}
          initial={false}
          animate={{ x: pin.x, y: pin.y }}
          transition={transition}
        >
          <ContextWindowPin letter={letter} radius={frame.pin} />
        </motion.g>
      ))}
    </svg>
  )
}
