import { motion } from 'motion/react'

import { ChainBuilderShape } from '@/components/labs/chain-builder-shape'
import { ChainBuilderText } from '@/components/labs/chain-builder-text'
import type {
  ChainFrame,
  ChainTransitions,
  DrawnPiece,
} from '@/lib/labs/chain-builder/types'

type ChainBuilderPieceProps = {
  piece: DrawnPiece
  frame: ChainFrame
  transitions: ChainTransitions
}

/** The piece in one of its forms, with the name of the form. */
export const ChainBuilderPiece = ({
  piece: { x, y, mark, look, from, attempt, label },
  frame,
  transitions,
}: ChainBuilderPieceProps) => (
  <>
    {label ? (
      <motion.g
        initial={from ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={transitions.result}
      >
        <ChainBuilderText
          text={label}
          frame={frame}
          className={
            look === 'current'
              ? 'fill-foreground font-semibold'
              : 'fill-muted-foreground'
          }
        />
      </motion.g>
    ) : null}
    <motion.g
      initial={from ? { x: x + from.x, y: y + from.y, opacity: 0 } : false}
      animate={{ x, y, opacity: 1 }}
      transition={transitions.result}
    >
      <motion.g
        initial={false}
        animate={{
          x: attempt ? [0, attempt.x, 0] : 0,
          y: attempt ? [0, attempt.y, 0] : 0,
        }}
        transition={transitions.attempt}
      >
        <ChainBuilderShape mark={mark} frame={frame} look={look} />
      </motion.g>
    </motion.g>
  </>
)
