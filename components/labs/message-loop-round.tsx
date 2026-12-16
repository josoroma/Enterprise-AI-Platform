import { motion, type Transition } from 'motion/react'

import { MessageLoopChip } from '@/components/labs/message-loop-chip'
import { MessageLoopMark } from '@/components/labs/message-loop-mark'
import { BARS, CHIP, placeResult } from '@/lib/labs/message-loop/scene'
import type { Pace, PlacedRound, Sheet } from '@/lib/labs/message-loop/types'

type MessageLoopRoundProps = {
  sheet: Sheet
  round: PlacedRound
  hasMoved: boolean
  pace: (name: Pace) => Transition
}

/**
 * Two messages of the list: what Claude asked for and, tied to each call by a
 * wire, what the program sent back.
 */
export const MessageLoopRound = ({
  sheet,
  round: { y, textX, calls, isLatest },
  hasMoved,
  pace,
}: MessageLoopRoundProps) => {
  const { row, code, text, hasKind, hasTools } = sheet
  const { kindX, chipX, textX: resultX } = placeResult(sheet)
  const inset = (row.height - CHIP) / 2
  const middle = row.height / 2
  return (
    <g>
      <motion.g
        initial={hasMoved ? { y: 40, opacity: 0.3 } : false}
        animate={{ y: 0, opacity: 1 }}
        transition={pace('pack')}
      >
        <rect
          x={textX}
          y={y + middle - 4.5}
          width={BARS - 4}
          height={3}
          rx={1.5}
          className='fill-muted-foreground'
        />
        <rect
          x={textX}
          y={y + middle + 1.5}
          width={BARS - 12}
          height={3}
          rx={1.5}
          className='fill-muted-foreground'
        />
        {calls.map(({ number, tool, x }) => (
          <g key={number}>
            {hasTools ? (
              <text
                x={x - 5}
                y={y + middle + 4.25}
                textAnchor='end'
                fontSize={code.size}
                className='fill-foreground font-mono'
              >
                {tool}
              </text>
            ) : null}
            <MessageLoopChip x={x} y={y + inset} number={number} kind='call' />
          </g>
        ))}
      </motion.g>
      {calls.map(({ number, result, resultY, x, wire }) => (
        <g key={number}>
          <motion.path
            d={wire}
            initial={hasMoved ? { pathLength: 0, opacity: 0 } : false}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={pace('wire')}
            strokeWidth={1.5}
            strokeLinecap='round'
            className='fill-none stroke-signal'
          />
          <motion.g
            initial={hasMoved ? { x: x - chipX, opacity: 0 } : false}
            animate={{ x: 0, y: 0, opacity: 1 }}
            transition={pace('result')}
          >
            {hasKind ? (
              <text
                x={kindX}
                y={resultY + middle + 4.25}
                fontSize={code.size}
                className='fill-foreground font-mono'
              >
                tool_result
              </text>
            ) : null}
            <MessageLoopChip
              x={chipX}
              y={resultY + inset}
              number={number}
              kind='result'
            />
            <text
              x={resultX}
              y={resultY + middle + text.size * 0.35}
              fontSize={text.size}
              className='fill-foreground'
            >
              {result}
            </text>
          </motion.g>
        </g>
      ))}
      {isLatest ? (
        <motion.g
          initial={hasMoved ? { opacity: 0 } : false}
          animate={{ opacity: 1 }}
          transition={pace('check')}
        >
          <MessageLoopMark
            x={sheet.list.x + sheet.list.width + 2}
            y={y + middle}
            mark='right'
          />
        </motion.g>
      ) : null}
    </g>
  )
}
