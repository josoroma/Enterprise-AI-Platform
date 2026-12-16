import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Frame, Row, RowView } from '@/lib/labs/config-scope/types'
import { pressHandlers } from '@/lib/labs/config-scope/press'

type ConfigScopeRowProps = {
  row: Row
  view: RowView
  frame: Frame
  transition: object
}

/** A file. Pressing it writes the chosen card there. */
export const ConfigScopeRow = ({
  row,
  view: { path, label, lines, hint, isLeaking, isChosen, onPress },
  frame,
  transition,
}: ConfigScopeRowProps) => {
  const textX = row.x - frame.row.inset + frame.row.indent
  const middle = row.height / 2
  // The path goes up to make room for what is under it.
  const pathY = lines.length > 0 ? 18 : middle + (hint ? -3 : 4.5)
  return (
    <g>
      <rect
        {...pressHandlers(onPress)}
        role='button'
        tabIndex={0}
        aria-label={label}
        aria-pressed={isChosen}
        x={row.x}
        y={row.y}
        width={row.width}
        height={row.height}
        rx={9}
        strokeWidth={isChosen ? 2 : 1}
        className={cn(
          'peer cursor-pointer touch-manipulation transition-colors outline-none',
          isChosen
            ? 'fill-signal/12 stroke-signal'
            : 'fill-card stroke-foreground/30 hover:fill-signal/8 hover:stroke-signal',
        )}
      />
      <rect
        aria-hidden
        x={row.x - 3}
        y={row.y - 3}
        width={row.width + 6}
        height={row.height + 6}
        rx={12}
        className='pointer-events-none fill-none stroke-signal stroke-[2.5] opacity-0 peer-focus-visible:opacity-100'
      />
      <g aria-hidden className='pointer-events-none'>
        <motion.text
          x={textX}
          initial={false}
          animate={{ y: row.y + pathY }}
          transition={transition}
          fontSize={frame.fontSize}
          className='fill-foreground font-mono font-medium'
        >
          {path}
        </motion.text>
        {hint ? (
          <text
            x={textX}
            y={row.y + middle + 14}
            fontSize={frame.fontSize}
            className='fill-foreground'
          >
            {hint}
          </text>
        ) : null}
        {lines.map(({ id, name, note }, index) => (
          <text
            key={id}
            x={textX}
            y={
              row.y +
              (note === null ? 36 : frame.line.first + index * frame.line.step)
            }
            fontSize={frame.fontSize}
            className={cn(
              'font-mono',
              isLeaking ? 'fill-destructive' : 'fill-foreground',
            )}
          >
            {name}
            {note === null ? null : (
              <tspan dx={6} className='fill-signal'>
                {note}
              </tspan>
            )}
          </text>
        ))}
      </g>
    </g>
  )
}
