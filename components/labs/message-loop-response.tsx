import { motion, type Transition } from 'motion/react'

import { MessageLoopChip } from '@/components/labs/message-loop-chip'
import { MessageLoopLines } from '@/components/labs/message-loop-lines'
import { cn } from '@/lib/design/cn'
import { CHIP, TAG } from '@/lib/labs/message-loop/scene'
import type { Pace, Scene, Tone } from '@/lib/labs/message-loop/types'

type MessageLoopResponseProps = {
  scene: Scene
  tone: Tone
  hasMoved: boolean
  pace: (name: Pace) => Transition
}

/**
 * Claude's response before it joins the list. After a mistake its `stop_reason`
 * fills in, because that is where to look.
 */
export const MessageLoopResponse = ({
  scene: {
    sheet: { card, text, code },
    response: { x, y, height, lines, requests, tag },
  },
  tone,
  hasMoved,
  pace,
}: MessageLoopResponseProps) => {
  const left = x + card.pad
  return (
    <motion.g
      initial={hasMoved ? { x: 28, opacity: 0 } : false}
      animate={{ x: 0, opacity: 1 }}
      transition={pace('arrive')}
    >
      {requests.map(({ number, wire }) => (
        <path
          key={number}
          d={wire}
          strokeWidth={1.5}
          strokeLinecap='round'
          className={cn(
            'fill-none [stroke-dasharray:1_5]',
            tone === 'wrong' ? 'stroke-destructive' : 'stroke-signal',
          )}
        />
      ))}
      <rect
        x={x + 0.75}
        y={y}
        width={card.width - 1.5}
        height={height}
        rx={14}
        strokeWidth={2}
        className='fill-card stroke-signal'
      />
      <MessageLoopLines
        x={left}
        y={y + card.pad - 2}
        lines={lines}
        size={text.size}
        line={text.line}
      />
      {requests.map(({ number, tool, input, y: top }) => (
        <g key={number}>
          <MessageLoopChip x={left} y={top} number={number} kind='call' />
          <text
            x={left + CHIP + 6}
            y={top + CHIP / 2 + 4.25}
            fontSize={code.size}
            className='fill-muted-foreground font-mono'
          >
            tool_use{' '}
            <tspan className='fill-foreground font-semibold'>{tool}</tspan>
          </text>
          <MessageLoopLines
            x={left}
            y={top + CHIP + 2}
            lines={input}
            size={code.size}
            line={code.line}
            className='font-mono'
          />
        </g>
      ))}
      <motion.g
        initial={hasMoved ? { y: -8, opacity: 0 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={pace('reason')}
      >
        <rect
          x={tag.x}
          y={tag.y}
          width={tag.width}
          height={TAG}
          rx={TAG / 2}
          strokeWidth={1.5}
          className={cn(
            'transition-colors duration-300',
            tone === 'open' && 'fill-card stroke-signal',
            tone === 'wrong' && 'fill-signal stroke-signal',
            tone === 'right' && 'fill-success stroke-success',
          )}
        />
        <text
          x={tag.x + tag.width / 2}
          y={tag.y + TAG / 2 + 4.5}
          textAnchor='middle'
          fontSize={code.size * 1.08}
          className={cn(
            'font-mono font-medium transition-colors duration-300',
            tone === 'open' ? 'fill-foreground' : 'fill-background',
          )}
        >
          {tag.text}
        </text>
      </motion.g>
    </motion.g>
  )
}
