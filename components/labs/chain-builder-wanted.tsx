import { AnimatePresence, motion, type Transition } from 'motion/react'

import { ChainBuilderShape } from '@/components/labs/chain-builder-shape'
import { ChainBuilderText } from '@/components/labs/chain-builder-text'
import type { ChainDrawing, ChainFrame } from '@/lib/labs/chain-builder/types'

type ChainBuilderWantedProps = {
  wanted: ChainDrawing['wanted']
  frame: ChainFrame
  isDone: boolean
  /** How it moves to a finished chain, or away from it. */
  transition: Transition
  /** When the check appears: once the piece is in its place. */
  arrival: Transition
}

/** The form the job asks for, as a place the piece has to fill. */
export const ChainBuilderWanted = ({
  wanted: { x, y, mark, place, cap, label, caption },
  frame,
  isDone,
  transition,
  arrival,
}: ChainBuilderWantedProps) => (
  <motion.g initial={false} animate={{ x, y }} transition={transition}>
    {caption ? (
      <ChainBuilderText
        text={caption}
        frame={frame}
        className='fill-muted-foreground'
      />
    ) : null}
    <ChainBuilderText
      text={label}
      frame={frame}
      className='fill-foreground font-semibold'
    />
    <g transform={`translate(${place.x} ${place.y})`}>
      <ChainBuilderShape mark={mark} frame={frame} look='empty' />
    </g>
    <g transform={`translate(${cap.x} ${cap.y})`} strokeWidth={1.5}>
      <path
        d={cap.path}
        strokeLinejoin='round'
        className='fill-secondary stroke-foreground/50'
      />
      <AnimatePresence initial={false}>
        {isDone ? (
          <motion.g
            key='done'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={arrival}
          >
            <path d={cap.path} className='fill-card stroke-card' />
            <path
              d={cap.path}
              strokeLinejoin='round'
              className='fill-success/10 stroke-success'
            />
            <g
              transform={`translate(${frame.cap.check.x} ${frame.cap.check.y})`}
            >
              <circle r={8} className='fill-success' />
              <path
                d='m-3.5.2 2.5 2.5 4.6-5.2'
                fill='none'
                strokeWidth={1.75}
                strokeLinecap='round'
                strokeLinejoin='round'
                className='stroke-background'
              />
            </g>
          </motion.g>
        ) : null}
      </AnimatePresence>
    </g>
  </motion.g>
)
