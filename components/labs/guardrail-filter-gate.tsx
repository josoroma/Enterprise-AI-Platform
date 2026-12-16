import { motion } from 'motion/react'

import { STILL_TRANSITION } from '@/lib/labs/constants'
import { DRAWING, GATE_TRANSITION } from '@/lib/labs/guardrail-filter/constants'
import type { Picture } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterGateProps = {
  gate: Picture['gates'][number]
  still: boolean
}

/** Posts between the lanes. The stricter the filter, the less they leave open. */
export const GuardrailFilterGate = ({
  gate: { x, from, to, jaws },
  still,
}: GuardrailFilterGateProps) => (
  <g>
    <line
      x1={x}
      x2={x}
      y1={from}
      y2={to}
      className='stroke-foreground/50 stroke-[1.5] [stroke-dasharray:2_4]'
    />
    {jaws.map(({ id, y, height }) => (
      <motion.rect
        key={id}
        x={x - DRAWING.bar / 2}
        width={DRAWING.bar}
        initial={false}
        animate={{ y, height }}
        transition={still ? STILL_TRANSITION : GATE_TRANSITION}
        rx={1.5}
        className='fill-foreground'
      />
    ))}
  </g>
)
