import { motion, type Transition } from 'motion/react'

import { ContextWindowBlocks } from '@/components/labs/context-window-blocks'
import { ContextWindowPin } from '@/components/labs/context-window-pin'
import { cn } from '@/lib/design/cn'
import { CROSS, SMALL_TEXT } from '@/lib/labs/context-window/constants'
import type { ApartPlace, Frame } from '@/lib/labs/context-window/types'

type ContextWindowApartProps = {
  frame: Frame
  apart: ApartPlace
  canMove: boolean
  transition: Transition
}

/** The other window, at the same scale, and the way to it and back. */
export const ContextWindowApart = ({
  frame: { left, line, bar, pin: radius },
  apart: { name, status, textY, y, isUsed, blocks, path, arrows, pin },
  canMove,
  transition,
}: ContextWindowApartProps) => (
  <g>
    <text x={left} y={textY} className={cn('fill-foreground', SMALL_TEXT)}>
      {name}
    </text>
    <text
      x={line}
      y={textY}
      textAnchor='end'
      className={cn('fill-muted-foreground', SMALL_TEXT)}
    >
      {status}
    </text>
    <rect
      x={left}
      y={y}
      width={line - left}
      height={bar}
      rx={3}
      className={cn(
        isUsed
          ? 'fill-foreground/5 stroke-foreground/60'
          : 'fill-none stroke-foreground/40 [stroke-dasharray:4_3]',
      )}
    />
    {isUsed ? (
      <>
        <motion.path
          d={path}
          initial={canMove ? { pathLength: 0 } : false}
          animate={{ pathLength: 1 }}
          transition={transition}
          strokeWidth={2}
          className='fill-none stroke-signal'
        />
        {arrows.map((arrow) => (
          <motion.path
            key={arrow.y}
            initial={canMove ? { opacity: 0 } : false}
            animate={{ opacity: 1 }}
            transition={transition}
            d={`M${arrow.x + 5} ${arrow.y - 5}l-5 5 5 5`}
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-signal'
          />
        ))}
        <g transform={`translate(0 ${y})`}>
          <ContextWindowBlocks
            blocks={blocks}
            height={bar}
            canMove={canMove}
            transition={transition}
          />
        </g>
        {pin ? (
          <g transform={`translate(${pin.x} ${y + bar / 2})`}>
            <ContextWindowPin
              letter={pin.letter}
              radius={radius}
              isMissing={!pin.isKnown}
            />
            {pin.isKnown ? null : (
              <path
                d={`M${radius} ${-radius + 1}${CROSS}`}
                strokeWidth={2.5}
                strokeLinecap='round'
                className='fill-none stroke-destructive'
              />
            )}
          </g>
        ) : null}
      </>
    ) : null}
  </g>
)
