import { motion, type Transition } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  OUTSIDE,
  ZONE_FILLS,
  ZONE_STROKES,
} from '@/lib/labs/sorting-tray/constants'
import type {
  Frame,
  Layout,
  PressHandlers,
  Zone,
  ZoneView,
} from '@/lib/labs/sorting-tray/types'

type SortingTrayZoneProps = {
  zone: Zone
  view: ZoneView
  layout: Layout
  frame: Frame
  /** There is no card left to place. */
  isOff: boolean
  transition: Transition
  press: PressHandlers
}

export const SortingTrayZone = ({
  zone,
  view: { name, tone },
  layout,
  frame,
  isOff,
  transition,
  press,
}: SortingTrayZoneProps) => (
  <motion.g
    data-place={zone.id}
    initial={false}
    animate={{ x: zone.x, y: zone.y }}
    transition={transition}
  >
    <motion.path
      {...press}
      role='button'
      tabIndex={0}
      aria-label={name}
      aria-disabled={isOff || undefined}
      initial={false}
      animate={{ d: zone.path }}
      transition={transition}
      className={cn(
        'peer touch-manipulation transition-[fill,stroke] outline-none',
        zone.id === OUTSIDE ? 'fill-card' : ZONE_FILLS[layout],
        ZONE_STROKES[tone],
        zone.id === OUTSIDE && tone === 'idle' && '[stroke-dasharray:5_4]',
        tone === 'over' && 'fill-signal/25',
        isOff ? 'cursor-default' : 'cursor-pointer hover:fill-signal/20',
      )}
    />
    <motion.path
      aria-hidden
      initial={false}
      animate={{ d: zone.focusPath }}
      transition={transition}
      className='pointer-events-none fill-none stroke-signal stroke-[2.5] opacity-0 peer-focus-visible:opacity-100'
    />
    <g aria-hidden className='pointer-events-none fill-foreground'>
      {zone.label.map(({ text, x, y }) => (
        <text
          key={y}
          x={x}
          y={y}
          fontSize={frame.label.size}
          className='font-semibold'
        >
          {text}
        </text>
      ))}
      {zone.hint.map(({ text, x, y }) => (
        <text key={y} x={x} y={y} fontSize={frame.hint.size}>
          {text}
        </text>
      ))}
    </g>
  </motion.g>
)
