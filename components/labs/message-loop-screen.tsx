import { motion, type Transition } from 'motion/react'

import { MessageLoopLines } from '@/components/labs/message-loop-lines'
import { MessageLoopMark } from '@/components/labs/message-loop-mark'
import { MessageLoopWait } from '@/components/labs/message-loop-wait'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  MESSAGE_LOOP_TEXT,
  TONE_STYLES,
} from '@/lib/labs/message-loop/constants'
import { PHONE_TOP } from '@/lib/labs/message-loop/scene'
import type { Pace, Scene, Tone } from '@/lib/labs/message-loop/types'

type MessageLoopScreenProps = {
  scene: Scene
  tone: Tone
  locale: Locale
  pace: (name: Pace) => Transition
}

/** What the customer sees: a phone in a wide drawing, its screen in a small one. */
export const MessageLoopScreen = ({
  scene: {
    sheet: { screen },
    screen: { x, y, height, arrow, bubble, question, reply },
  },
  tone,
  locale,
  pace,
}: MessageLoopScreenProps) => {
  const { isPhone, size, line } = screen
  const width = screen.width - 2
  const left = x + (isPhone ? 20 : 12)
  const asked = question.length * line + 12
  const isWaiting = reply.length === 0
  const tall = isWaiting ? 27 : reply.length * line + 12
  const styles = TONE_STYLES[tone]
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={isPhone ? 22 : 14}
        strokeWidth={1.5}
        className={cn(
          'fill-card transition-colors duration-300',
          isPhone ? 'stroke-foreground/50' : styles.stroke,
        )}
      />
      <text
        x={isPhone ? x + width / 2 : left}
        y={y + (isPhone ? 22 : 17)}
        textAnchor={isPhone ? 'middle' : 'start'}
        fontSize={12}
        className='fill-muted-foreground'
      >
        {pick(MESSAGE_LOOP_TEXT[isPhone ? 'phone' : 'screen'], locale)}
      </text>
      {isPhone ? (
        <>
          <path
            d={`M${x + width / 2 - 20} ${y + height - 11}h40`}
            strokeWidth={3}
            strokeLinecap='round'
            className='stroke-foreground/30'
          />
          <rect
            x={x + 12}
            y={PHONE_TOP}
            width={width - 20}
            height={asked}
            rx={12}
            className='fill-secondary'
          />
          <MessageLoopLines
            x={left}
            y={PHONE_TOP + 6}
            lines={question}
            size={size}
            line={line}
          />
          <rect
            x={x + 8}
            y={bubble}
            width={isWaiting ? 52 : width - 20}
            height={tall}
            rx={12}
            strokeWidth={1.5}
            className={cn('fill-card', styles.stroke)}
          />
        </>
      ) : null}
      {isWaiting ? (
        <MessageLoopWait x={isPhone ? x + 34 : left + 16} y={bubble + 13.5} />
      ) : null}
      {isWaiting || tone === 'open' ? null : (
        <motion.g
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={pace('show')}
        >
          <MessageLoopLines
            x={isPhone ? x + 17 : left}
            y={bubble + (isPhone ? 6 : 0)}
            lines={reply}
            size={size}
            line={line}
          />
          <path
            d={arrow}
            strokeWidth={2}
            strokeLinecap='round'
            strokeLinejoin='round'
            className={cn('fill-none', styles.stroke)}
          />
          <MessageLoopMark
            x={isPhone ? x + width - 14 : x + width - 6}
            y={isPhone ? bubble + 2 : y + 2}
            mark={tone}
          />
        </motion.g>
      )}
    </g>
  )
}
