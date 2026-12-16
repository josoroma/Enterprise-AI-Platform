import { motion } from 'motion/react'

import { SECONDS } from '@/lib/labs/config-scope/constants'
import { DELAYS } from '@/lib/labs/config-scope/motion'
import type { Pulse } from '@/lib/labs/config-scope/types'

type ConfigScopePulseProps = { pulse: Pulse }

/** A copy of the card on its way to a session that loads it. */
export const ConfigScopePulse = ({
  pulse: { x, y, times },
}: ConfigScopePulseProps) => (
  <motion.circle
    aria-hidden
    r={5.5}
    strokeWidth={2}
    initial={{ cx: x[0], cy: y[0], opacity: 0 }}
    animate={{ cx: x, cy: y, opacity: [0, 1, 1, 0] }}
    transition={{
      cx: { times, duration: SECONDS.run, delay: DELAYS.run, ease: 'linear' },
      cy: { times, duration: SECONDS.run, delay: DELAYS.run, ease: 'linear' },
      opacity: {
        times: [0, 0.05, 0.95, 1],
        duration: SECONDS.run,
        delay: DELAYS.run,
      },
    }}
    className='pointer-events-none fill-signal stroke-card'
  />
)
