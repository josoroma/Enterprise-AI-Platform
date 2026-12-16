import { AnimatePresence, motion } from 'motion/react'

import { ChainBuilderCross } from '@/components/labs/chain-builder-cross'
import { ChainBuilderLink } from '@/components/labs/chain-builder-link'
import { ChainBuilderPiece } from '@/components/labs/chain-builder-piece'
import { ChainBuilderText } from '@/components/labs/chain-builder-text'
import { ChainBuilderWanted } from '@/components/labs/chain-builder-wanted'
import { cn } from '@/lib/design/cn'
import {
  CHAIN_TRANSITIONS,
  STILL_TRANSITIONS,
} from '@/lib/labs/chain-builder/constants'
import type { ChainDrawing } from '@/lib/labs/chain-builder/types'

type ChainBuilderChainProps = {
  drawing: ChainDrawing
  still: boolean
  className?: string
}

export const ChainBuilderChain = ({
  drawing: {
    frame,
    path,
    start,
    startCaption,
    links,
    cross,
    wanted,
    shift,
    isDone,
  },
  still,
  className,
}: ChainBuilderChainProps) => {
  const transitions = still ? STILL_TRANSITIONS : CHAIN_TRANSITIONS
  const closing = isDone ? transitions.close : transitions.open
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      className={cn('w-full', className)}
    >
      <path
        d={path}
        strokeWidth={2}
        strokeLinecap='round'
        strokeDasharray='0.1 7'
        className={cn(
          'stroke-foreground/50 transition-opacity',
          isDone && 'opacity-0',
        )}
      />
      <ChainBuilderWanted
        wanted={wanted}
        frame={frame}
        isDone={isDone}
        transition={closing}
        arrival={transitions.done}
      />
      <motion.g initial={false} animate={shift} transition={closing}>
        {/* What a block gives comes out from under it, so the last link goes
            first. A chain that was already there does not arrive again. */}
        <AnimatePresence initial={false}>
          {[...links].reverse().map((link) => (
            <ChainBuilderLink
              key={link.key}
              link={link}
              frame={frame}
              transitions={transitions}
            />
          ))}
          {cross ? (
            <ChainBuilderCross
              key={`cross-${cross.x}-${cross.y}`}
              at={cross}
              transition={transitions.cross}
            />
          ) : null}
        </AnimatePresence>
        <ChainBuilderText
          text={startCaption}
          frame={frame}
          className='fill-muted-foreground'
        />
        <ChainBuilderPiece
          piece={start}
          frame={frame}
          transitions={transitions}
        />
      </motion.g>
    </svg>
  )
}
