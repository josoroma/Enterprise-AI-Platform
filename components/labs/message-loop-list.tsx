import { motion, type Transition } from 'motion/react'

import { MessageLoopLines } from '@/components/labs/message-loop-lines'
import { MessageLoopRound } from '@/components/labs/message-loop-round'
import type { Pace, Scene } from '@/lib/labs/message-loop/types'

type MessageLoopListProps = {
  scene: Scene
  hasMoved: boolean
  pace: (name: Pace) => Transition
}

/** The messages the program sends, all of them, in every request. */
export const MessageLoopList = ({
  scene: { sheet, panel, question, rounds },
  hasMoved,
  pace,
}: MessageLoopListProps) => {
  const { list, text, row } = sheet
  const frame = {
    x: list.x + 0.75,
    y: panel.y,
    width: list.width - 1.5,
    rx: 12,
  }
  return (
    <g>
      <motion.rect
        {...frame}
        initial={false}
        animate={{ height: panel.height }}
        transition={pace('pack')}
        strokeWidth={1.5}
        className='fill-muted/60 stroke-foreground/25'
      />
      {hasMoved && rounds.length > 0 ? (
        // The whole list goes out, not only what is new.
        <motion.rect
          key={rounds.length}
          {...frame}
          height={panel.height}
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 0] }}
          transition={pace('send')}
          strokeWidth={2.5}
          className='fill-signal/10 stroke-signal'
        />
      ) : null}
      <MessageLoopLines
        x={list.x + list.pad}
        y={question.y}
        lines={question.lines}
        size={text.size}
        line={question.isOpen ? text.line : row.height}
      />
      {rounds.map((round) => (
        <MessageLoopRound
          key={round.step}
          sheet={sheet}
          round={round}
          hasMoved={hasMoved}
          pace={pace}
        />
      ))}
    </g>
  )
}
