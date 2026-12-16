import { motion, type Transition } from 'motion/react'

import { MessageLoopChip } from '@/components/labs/message-loop-chip'
import { MessageLoopMark } from '@/components/labs/message-loop-mark'
import { cn } from '@/lib/design/cn'
import { TONE_STYLES } from '@/lib/labs/message-loop/constants'
import { CHIP } from '@/lib/labs/message-loop/scene'
import type { Pace, Scene, SlotView } from '@/lib/labs/message-loop/types'

type MessageLoopSlotProps = {
  scene: Scene
  slot: SlotView
  hasMoved: boolean
  pace: (name: Pace) => Transition
}

/** Where the program answers. It is empty until the reader chooses. */
export const MessageLoopSlot = ({
  scene: {
    sheet,
    slot: { y },
  },
  slot: { tone, text, chips },
  hasMoved,
  pace,
}: MessageLoopSlotProps) => {
  const { slot, list, text: font } = sheet
  const start = list.x + 10
  const isOpen = tone === 'open'
  return (
    <motion.g
      initial={hasMoved ? { opacity: 0, x: isOpen ? 0 : -10 } : false}
      animate={{ opacity: 1, x: 0 }}
      transition={pace(isOpen ? 'ask' : 'act')}
    >
      <rect
        x={list.x + 0.75}
        y={y}
        width={slot.width}
        height={slot.height}
        rx={10}
        strokeWidth={1.5}
        className={cn(
          'fill-card',
          TONE_STYLES[tone].stroke,
          isOpen && '[stroke-dasharray:4_4]',
        )}
      />
      {chips.map(({ number, isMissing }, index) => (
        <MessageLoopChip
          key={number}
          x={start + index * (CHIP + 5)}
          y={y + (slot.height - CHIP) / 2}
          number={number}
          kind={isMissing ? 'missing' : 'result'}
        />
      ))}
      <text
        x={start + chips.length * (CHIP + 5) + (chips.length > 0 ? 3 : 0)}
        y={y + slot.height / 2 + font.size * 0.35}
        fontSize={font.size}
        className={cn(isOpen ? 'fill-muted-foreground' : 'fill-foreground')}
      >
        {text}
      </text>
      {isOpen ? null : (
        <MessageLoopMark x={list.x + slot.width - 2} y={y + 1} mark={tone} />
      )}
    </motion.g>
  )
}
