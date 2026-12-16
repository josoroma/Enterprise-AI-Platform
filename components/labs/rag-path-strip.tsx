import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import { TEXT } from '@/lib/labs/rag-path/constants'
import type { Strip } from '@/lib/labs/rag-path/types'

type RagPathStripProps = { strip: Strip; transition: Transition }

/** A passage as a strip of paper that travels through the drawing. */
export const RagPathStrip = ({
  strip: { code, box, isShown, hasCode, codeAt, isSent },
  transition,
}: RagPathStripProps) => (
  <motion.g
    initial={false}
    animate={{ opacity: isShown ? 1 : 0 }}
    transition={transition}
  >
    <motion.rect
      initial={false}
      animate={box}
      transition={transition}
      rx={4}
      className={cn(
        'transition-colors duration-300',
        isSent
          ? 'fill-card stroke-signal'
          : 'fill-secondary stroke-foreground/50',
      )}
    />
    <motion.text
      initial={false}
      animate={{ ...codeAt, opacity: hasCode ? 1 : 0 }}
      transition={transition}
      textAnchor='middle'
      fontSize={TEXT.size}
      className={cn('fill-foreground font-mono', isSent && 'font-semibold')}
    >
      {hasCode ? code : null}
    </motion.text>
  </motion.g>
)
