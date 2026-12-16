import type { Transition } from 'motion/react'

import { SECONDS } from '@/lib/labs/config-scope/constants'
import { STILL_TRANSITION } from '@/lib/labs/constants'

/** When each part of a move starts, in seconds from the press. */
export const DELAYS = {
  wire: SECONDS.fly * 0.7,
  run: SECONDS.fly,
  mark: SECONDS.fly + SECONDS.run * 0.9,
} as const

type Transitions = Record<'fly' | 'wire' | 'arrive' | 'leave', Transition>

const MOVING: Transitions = {
  fly: { duration: SECONDS.fly, ease: 'easeInOut' },
  wire: { duration: SECONDS.wire, delay: DELAYS.wire, ease: 'easeOut' },
  arrive: { duration: SECONDS.mark, delay: DELAYS.mark, ease: 'easeOut' },
  leave: { duration: SECONDS.mark, ease: 'easeOut' },
}

const STILL: Transitions = {
  fly: STILL_TRANSITION,
  wire: STILL_TRANSITION,
  arrive: STILL_TRANSITION,
  leave: STILL_TRANSITION,
}

/**
 * The card goes to its file, its line reaches the sessions, a copy runs along
 * it and then the sessions show what they got.
 */
export const transitionsOf = (still: boolean): Transitions =>
  still ? STILL : MOVING
