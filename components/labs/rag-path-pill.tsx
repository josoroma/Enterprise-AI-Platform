import { motion, type Transition } from 'motion/react'

import { PILL, TEXT } from '@/lib/labs/rag-path/constants'
import type { Box } from '@/lib/labs/rag-path/types'

type RagPathPillProps = {
  box: Box
  label: string
  transition: Transition
}

/** The question, which travels to the prompt with the passages it found. */
export const RagPathPill = ({ box, label, transition }: RagPathPillProps) => (
  <motion.g
    initial={false}
    animate={{ x: box.x, y: box.y }}
    transition={transition}
  >
    <rect
      width={PILL.width}
      height={PILL.height}
      rx={PILL.height / 2}
      className='fill-foreground stroke-foreground'
    />
    <text
      x={PILL.width / 2}
      y={PILL.height / 2 + TEXT.drop}
      textAnchor='middle'
      fontSize={TEXT.size}
      className='fill-background font-medium'
    >
      {label}
    </text>
  </motion.g>
)
