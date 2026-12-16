import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { Frame, ToolShape } from '@/lib/labs/tool-router/types'

type ToolRouterToolProps = {
  tool: ToolShape
  frame: Frame
  /** The open message ends here. */
  isTarget: boolean
  transition: Transition
}

/**
 * A tool with its name and, as lines, how much its description says. Its place
 * is its middle, so it grows and shrinks around the cables that reach it.
 */
export const ToolRouterTool = ({
  tool: { name, letter, bars, isForeign, isAlone, y, height },
  frame: { tool: size, fontSize },
  isTarget,
  transition,
}: ToolRouterToolProps) => {
  const hasBars = bars.length > 0 && height >= 40
  const top = -height / 2
  const room = size.width - size.pad - (letter ? 32 : 10)
  return (
    <motion.g
      initial={{ opacity: 0, x: size.x, y: y + height / 2 }}
      animate={{ opacity: 1, x: size.x, y: y + height / 2 }}
      exit={{ opacity: 0 }}
      transition={transition}
    >
      <motion.rect
        initial={false}
        animate={{ attrY: top, height }}
        transition={transition}
        x={0}
        width={size.width - 1}
        rx={Math.min(9, height / 2.5)}
        strokeWidth={isTarget ? 2.25 : 1.25}
        strokeDasharray={isForeign || isAlone ? '4 3' : undefined}
        className={cn(
          'transition-colors',
          isTarget ? 'fill-signal/10 stroke-signal' : 'stroke-foreground/50',
          !isTarget && (isForeign || isAlone ? 'fill-card' : 'fill-secondary'),
        )}
      />
      <text
        x={size.pad}
        y={hasBars ? top + 15 : 0.5}
        dominantBaseline='central'
        fontSize={isAlone ? fontSize : size.size}
        className={cn('fill-foreground', !isAlone && 'font-mono font-medium')}
      >
        {name}
      </text>
      {hasBars
        ? bars.map((bar, index) => (
            // A new text is a new line, so the reader sees it being written.
            <motion.path
              key={`${index}-${bar}`}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={
                transition.duration === 0
                  ? transition
                  : { duration: 0.25, delay: index * 0.18, ease: 'linear' }
              }
              d={`M${size.pad + 1} ${top + 27 + index * 5.5}h${bar * room}`}
              strokeWidth={2.25}
              className='stroke-foreground/45'
            />
          ))
        : null}
      {letter && height >= 40 ? (
        <text
          x={size.width - 12}
          y={-top - 13}
          textAnchor='middle'
          dominantBaseline='central'
          fontSize={size.size + 2}
          className='fill-foreground font-semibold'
        >
          {letter}
        </text>
      ) : null}
    </motion.g>
  )
}
