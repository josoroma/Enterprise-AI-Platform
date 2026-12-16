import { motion } from 'motion/react'

import { SortingTrayFace } from '@/components/labs/sorting-tray-face'
import { MISS_SHAKE, MISS_TRANSITION } from '@/lib/labs/sorting-tray/constants'
import type { CardFace, Frame, Point } from '@/lib/labs/sorting-tray/types'

type SortingTrayMissProps = {
  face: CardFace
  frame: Frame
  width: number
  /** Where the card left the hand, and the place that does not take it. */
  start: Point
  middle: Point
}

/** A card that tries a place, shakes and goes back to the hand. */
export const SortingTrayMiss = ({
  face: { number, front },
  frame,
  width,
  start,
  middle,
}: SortingTrayMissProps) => {
  const x = middle.x - width / 2
  const y = middle.y - frame.card.height / 2
  return (
    <motion.g
      aria-hidden
      initial={{ ...start, opacity: 1 }}
      animate={{
        x: [start.x, ...MISS_SHAKE.map((shift) => x + shift), start.x],
        y: [start.y, ...MISS_SHAKE.map(() => y), start.y],
        opacity: [1, ...MISS_SHAKE.map(() => 1), 0],
      }}
      transition={MISS_TRANSITION}
      className='pointer-events-none'
    >
      <SortingTrayFace
        number={number}
        lines={front}
        tone='open'
        frame={frame}
        width={width}
      />
    </motion.g>
  )
}
