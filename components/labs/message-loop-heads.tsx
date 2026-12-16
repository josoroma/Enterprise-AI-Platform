import { motion, type Transition } from 'motion/react'

import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { BUBBLE, MESSAGE_LOOP_TEXT } from '@/lib/labs/message-loop/constants'
import type { Pace, Sheet } from '@/lib/labs/message-loop/types'

type MessageLoopHeadsProps = {
  sheet: Sheet
  count: string
  locale: Locale
  /** The rounds so far. With each one the two sides light up in turn. */
  rounds: number
  pace: (name: Pace) => Transition
}

/** The two sides, and between them how long their list is. */
export const MessageLoopHeads = ({
  sheet: { head, list },
  count,
  locale,
  rounds,
  pace,
}: MessageLoopHeadsProps) => {
  const { glyph, size } = head
  const right = list.x + list.width
  const baseline = head.height - 9
  const top = baseline - size * 0.36 - (glyph * 0.8) / 2
  const room = glyph > 0 ? glyph + 6 : 0
  return (
    <g>
      {glyph > 0 ? (
        <g
          strokeWidth={1.75}
          strokeLinecap='round'
          strokeLinejoin='round'
          className='fill-none'
        >
          <g
            transform={`translate(${list.x + 1} ${top}) scale(${glyph / 20})`}
            className='stroke-foreground'
          >
            {rounds > 0 ? (
              <motion.rect
                key={rounds}
                width={20}
                height={16}
                rx={4}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={pace('program')}
                className='fill-signal/40 stroke-signal'
              />
            ) : null}
            <rect width={20} height={16} rx={4} />
            <path d='m5 5 3.5 3L5 11m6 .5h4' />
          </g>
          <g
            transform={`translate(${right - glyph - 1} ${top}) scale(${glyph / 20})`}
            className='stroke-signal'
          >
            {rounds > 0 ? (
              <motion.path
                key={rounds}
                d={BUBBLE}
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={pace('claude')}
                className='fill-signal/40'
              />
            ) : null}
            <path d={BUBBLE} />
            <path d='M5 5h10M5 8.5h6' />
          </g>
        </g>
      ) : null}
      <text
        x={list.x + room}
        y={baseline}
        fontSize={size}
        className='fill-foreground font-semibold'
      >
        {pick(MESSAGE_LOOP_TEXT.program, locale)}
      </text>
      <text
        x={list.x + list.width / 2 + (glyph > 0 ? 18 : 12)}
        y={baseline}
        textAnchor='middle'
        fontSize={size - 1}
        className='fill-muted-foreground'
      >
        {count}
      </text>
      <text
        x={right - room}
        y={baseline}
        textAnchor='end'
        fontSize={size}
        className='fill-foreground font-semibold'
      >
        Claude
      </text>
    </g>
  )
}
