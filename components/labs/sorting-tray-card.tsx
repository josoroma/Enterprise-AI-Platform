import { motion, type Transition } from 'motion/react'

import { SortingTrayFace } from '@/components/labs/sorting-tray-face'
import {
  FACE_TRANSITION,
  TURN,
  TURN_TRANSITION,
} from '@/lib/labs/sorting-tray/constants'
import type {
  CardView,
  Frame,
  Point,
  PressHandlers,
  TrayCard,
} from '@/lib/labs/sorting-tray/types'

type SortingTrayCardProps = {
  card: TrayCard
  view: CardView
  frame: Frame
  width: number
  /** Where it comes from, when the reader has just placed it. */
  start: Point | null
  transition: Transition
  press: PressHandlers
}

/** A placed card. It flies to its place and, if it has a back, turns over. */
export const SortingTrayCard = ({
  card: { number, front, back, isRare, place, x, y },
  view: { name, tone },
  frame,
  width,
  start,
  transition,
  press,
}: SortingTrayCardProps) => {
  const turns = start !== null && back !== null && tone === 'right'
  const face = { number, tone, frame, width }
  const { height } = frame.card
  return (
    <g data-place={place}>
      {/* The part to press waits in its place and only the drawing flies: on
          its way it would cover the next card, which the reader may grab. */}
      <rect
        {...press}
        role='button'
        tabIndex={0}
        aria-label={name}
        aria-pressed={tone !== 'idle'}
        x={x}
        y={y}
        width={width}
        height={height}
        rx={9}
        className='peer cursor-pointer touch-manipulation fill-transparent outline-none'
      />
      <motion.g
        aria-hidden
        initial={start ?? false}
        animate={{ x, y }}
        transition={transition}
        className='pointer-events-none'
      >
        <motion.g
          initial={turns ? { scaleX: 1 } : false}
          animate={{ scaleX: turns ? TURN.scaleX : 1 }}
          transition={turns ? TURN_TRANSITION : transition}
        >
          <motion.g
            initial={turns ? { opacity: 0 } : false}
            animate={{ opacity: turns ? TURN.back : 1 }}
            transition={turns ? FACE_TRANSITION : transition}
          >
            <SortingTrayFace {...face} lines={back ?? front} isDark={isRare} />
          </motion.g>
          {turns ? (
            <motion.g
              initial={{ opacity: 1 }}
              animate={{ opacity: TURN.front }}
              transition={FACE_TRANSITION}
            >
              <SortingTrayFace {...face} lines={front} />
            </motion.g>
          ) : null}
        </motion.g>
      </motion.g>
      <rect
        aria-hidden
        x={x - 3.5}
        y={y - 3.5}
        width={width + 7}
        height={height + 7}
        rx={12}
        className='pointer-events-none fill-none stroke-signal stroke-[2.5] opacity-0 peer-focus-visible:opacity-100'
      />
    </g>
  )
}
