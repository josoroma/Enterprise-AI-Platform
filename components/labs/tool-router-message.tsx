import { AnimatePresence, motion, type Transition } from 'motion/react'

import { ToolRouterMark } from '@/components/labs/tool-router-mark'
import { cn } from '@/lib/design/cn'
import { FATE_LOOKS } from '@/lib/labs/tool-router/constants'
import type { Frame, MessageView } from '@/lib/labs/tool-router/types'

type ToolRouterMessageProps = {
  number: number
  row: { y: number; lines: readonly string[] }
  message: MessageView
  frame: Frame
  transition: Transition
  onPick: () => void
}

/** A message, its number and how it did. Its whole row can be pressed. */
export const ToolRouterMessage = ({
  number,
  row: { y, lines },
  message: { name, fate, isPicked },
  frame: { text, disc, row },
  transition,
  onPick,
}: ToolRouterMessageProps) => {
  const box = {
    x: 0.5,
    y: 1 - row / 2,
    width: disc.x + disc.radius + 5,
    height: row - 2,
    rx: 10,
  }
  return (
    <g
      role='button'
      tabIndex={0}
      aria-label={name}
      aria-pressed={isPicked}
      transform={`translate(0 ${y})`}
      className='group cursor-pointer touch-manipulation outline-none'
      onClick={onPick}
      onKeyDown={(event) => {
        if (event.key !== 'Enter' && event.key !== ' ') return
        event.preventDefault()
        onPick()
      }}
    >
      {/* The spaces keep the words apart for voice control, which looks for what
          it sees in the name of the button. */}
      <g aria-hidden>
        <rect
          {...box}
          strokeWidth={1.5}
          className={cn(
            'transition-colors',
            isPicked
              ? 'fill-signal/10 stroke-signal'
              : 'fill-transparent stroke-transparent group-hover:fill-foreground/5',
          )}
        />
        <circle
          cx={disc.x}
          r={disc.radius}
          className={cn('transition-[fill]', FATE_LOOKS[fate].fill)}
        />
        <text
          x={disc.x}
          y={0.5}
          textAnchor='middle'
          dominantBaseline='central'
          fontSize={text.size + 1}
          className='fill-background font-semibold'
        >
          {`${number} `}
        </text>
        {lines.map((line, index) => (
          <text
            key={index}
            x={text.x}
            y={(index - (lines.length - 1) / 2) * text.line}
            dominantBaseline='central'
            fontSize={text.size}
            className='fill-foreground'
          >
            {`${line} `}
          </text>
        ))}
        <g
          transform={`translate(${disc.x + disc.radius * 0.8} ${-disc.radius * 0.85})`}
        >
          <AnimatePresence initial={false}>
            <motion.g
              key={fate}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={transition}
            >
              <ToolRouterMark fate={fate} radius={disc.radius * 0.62} />
            </motion.g>
          </AnimatePresence>
        </g>
      </g>
      <rect
        {...box}
        x={-2.5}
        y={box.y - 3}
        width={box.width + 6}
        height={box.height + 6}
        rx={13}
        className='pointer-events-none fill-none stroke-signal stroke-[2.5] opacity-0 group-focus-visible:opacity-100'
      />
    </g>
  )
}
