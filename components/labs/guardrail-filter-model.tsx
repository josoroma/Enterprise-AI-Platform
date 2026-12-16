import { motion } from 'motion/react'

import { GuardrailFilterKey } from '@/components/labs/guardrail-filter-key'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  DRAWING,
  GATE_TRANSITION,
  GUARDRAIL_FILTER_TEXT,
} from '@/lib/labs/guardrail-filter/constants'
import type { Picture } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterModelProps = {
  locale: Locale
  picture: Picture
  /** The key is in the prompt. Null when there is none. */
  isSecretIn: boolean | null
  still: boolean
}

/** The model between the gates, with its prompt and what the prompt holds. */
export const GuardrailFilterModel = ({
  locale,
  picture: { model, secret, lanes },
  isSecretIn,
  still,
}: GuardrailFilterModelProps) => {
  const { prompt, pad, fontSize } = DRAWING
  const height = prompt - pad
  const middle = secret ? secret.y + height / 2 : 0
  return (
    <g>
      <rect {...model} rx={14} className='fill-card' />
      <rect
        {...model}
        rx={14}
        strokeWidth={1.75}
        className='fill-signal/10 stroke-signal'
      />
      {lanes.map(({ lane, y }) =>
        lane.ending !== 'stop' && lane.side !== 'out' ? (
          <line
            key={lane.id}
            x1={model.x + 6}
            x2={model.x + model.width - 6}
            y1={y}
            y2={y}
            strokeLinecap='round'
            className='stroke-signal/60 stroke-2 [stroke-dasharray:0.1_5]'
          />
        ) : null,
      )}
      {secret ? (
        <>
          <rect
            x={secret.x}
            y={secret.y}
            width={secret.width}
            height={height}
            rx={10}
            className={cn(
              'fill-card stroke-foreground/50',
              !isSecretIn && '[stroke-dasharray:3_3]',
            )}
          />
          <text
            x={secret.x + 4.5}
            y={middle + fontSize * 0.32}
            fontSize={fontSize}
            className='fill-foreground'
          >
            {GUARDRAIL_FILTER_TEXT.prompt[locale]}
          </text>
          <motion.g
            initial={false}
            animate={{
              x: isSecretIn ? secret.x + secret.width - 10 : secret.out,
            }}
            transition={still ? STILL_TRANSITION : GATE_TRANSITION}
          >
            <GuardrailFilterKey y={middle} />
          </motion.g>
        </>
      ) : null}
    </g>
  )
}
