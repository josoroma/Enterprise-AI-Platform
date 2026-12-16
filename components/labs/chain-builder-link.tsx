import { motion } from 'motion/react'

import { ChainBuilderPiece } from '@/components/labs/chain-builder-piece'
import { ChainBuilderShape } from '@/components/labs/chain-builder-shape'
import { ChainBuilderText } from '@/components/labs/chain-builder-text'
import { cn } from '@/lib/design/cn'
import type {
  ChainFrame,
  ChainTransitions,
  DrawnLink,
} from '@/lib/labs/chain-builder/types'

type ChainBuilderLinkProps = {
  link: DrawnLink
  frame: ChainFrame
  transitions: ChainTransitions
}

/** A block and the piece that comes out from under it. */
export const ChainBuilderLink = ({
  link: { block, place, result },
  frame,
  transitions,
}: ChainBuilderLinkProps) => (
  <>
    {result ? (
      <ChainBuilderPiece
        piece={result}
        frame={frame}
        transitions={transitions}
      />
    ) : null}
    <motion.g
      initial={{
        x: block.x + block.from.x,
        y: block.y + block.from.y,
        opacity: 0,
      }}
      animate={{ x: block.x, y: block.y, opacity: 1 }}
      transition={transitions.block}
    >
      {place ? (
        <g transform={`translate(${place.x} ${place.y})`}>
          <ChainBuilderShape mark={place.mark} frame={frame} look='empty' />
        </g>
      ) : null}
      <path
        d={block.path}
        strokeWidth={1.5}
        strokeLinejoin='round'
        strokeDasharray={block.isReached ? undefined : '4 4'}
        className={cn(
          'stroke-foreground/50',
          block.isReached ? 'fill-secondary' : 'fill-card',
        )}
      />
      <ChainBuilderText
        text={block.name}
        frame={frame}
        className={cn(
          'font-medium',
          block.isReached ? 'fill-foreground' : 'fill-muted-foreground',
        )}
      />
    </motion.g>
  </>
)
