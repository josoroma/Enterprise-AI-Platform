import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import type { WindowDrawing } from '@/lib/labs/prompt-builder/types'

type PromptBuilderBarProps = {
  drawing: WindowDrawing
  /** How much of the window is for the request and how much for the answer. */
  forRequest: string
  forAnswer: string
  transition: Transition
  className?: string
}

/** The window as a frame, full of blocks. What does not fit stays outside. */
export const PromptBuilderBar = ({
  drawing: { frame, height, bar, answer, blocks },
  forRequest,
  forAnswer,
  transition,
  className,
}: PromptBuilderBarProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${height}`}
    fontSize={frame.fontSize}
    className={cn('block h-auto w-full', className)}
  >
    <text x={bar.x} y={frame.labelHeight - 8} className='fill-muted-foreground'>
      {forRequest}
    </text>
    <text
      x={answer.x + answer.width}
      y={frame.labelHeight - 8}
      textAnchor='end'
      className='fill-muted-foreground'
    >
      {forAnswer}
    </text>
    <rect {...answer} className='fill-foreground/10' />
    {blocks.map(({ key, letter, name, isRequest, isOut, ...box }) => (
      <motion.g
        key={key}
        initial={false}
        animate={{ x: box.x, y: box.y }}
        transition={transition}
      >
        <motion.rect
          initial={false}
          animate={{ width: box.width, height: box.height }}
          transition={transition}
          className={cn(
            isOut
              ? 'fill-destructive/10 stroke-destructive [stroke-dasharray:4_3]'
              : isRequest
                ? 'fill-foreground/15 stroke-foreground/60'
                : 'fill-signal/15 stroke-signal',
          )}
        />
        {letter ? (
          <text
            x={name.length > 0 ? 9 : box.width / 2}
            y={box.height / 2}
            dy='0.35em'
            textAnchor={name.length > 0 ? 'start' : 'middle'}
            className='fill-foreground font-mono font-semibold'
          >
            {letter}
          </text>
        ) : null}
        {name.map((line, index) => (
          <text
            key={line}
            x={25}
            y={box.height / 2 + (index - (name.length - 1) / 2) * 14}
            dy='0.35em'
            className='fill-foreground'
          >
            {line}
          </text>
        ))}
      </motion.g>
    ))}
    <rect {...bar} strokeWidth={2} className='fill-none stroke-foreground' />
    <line
      x1={answer.x}
      x2={answer.x}
      y1={answer.y}
      y2={answer.y + answer.height}
      strokeWidth={2}
      className='stroke-foreground'
    />
  </svg>
)
