import { motion } from 'motion/react'

import { SchemaFormMark } from '@/components/labs/schema-form-mark'
import { cn } from '@/lib/design/cn'
import { SLOT_LOOKS, SLOT_MOVES } from '@/lib/labs/schema-form/constants'
import type { Moves, SlotView } from '@/lib/labs/schema-form/types'

type SchemaFormSlotProps = { slot: SlotView; fontSize: number; moves: Moves }

/** A value of the record, under the place it was read from. */
export const SchemaFormSlot = ({
  slot: { x, y, width, height, text, verdict, badge, link },
  fontSize,
  moves: { hasMoved, transition },
}: SchemaFormSlotProps) => (
  <>
    {link ? (
      <path
        d={`M${link.x} ${link.from}V${link.to}`}
        strokeWidth={2}
        strokeDasharray={verdict === 'wrong' ? '3 3' : undefined}
        className={SLOT_LOOKS[verdict].link}
      />
    ) : null}
    <g transform={`translate(${x + width / 2} ${y + height / 2})`}>
      <motion.g
        key={`${verdict}-${text}`}
        initial={hasMoved ? SLOT_MOVES[verdict] : false}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={transition}
      >
        <rect
          x={-width / 2}
          y={-height / 2}
          width={width}
          height={height}
          rx={6}
          strokeWidth={verdict === 'read' ? 1.25 : 2}
          strokeDasharray={verdict === 'wrong' ? '5 3' : undefined}
          className={SLOT_LOOKS[verdict].box}
        />
        <text
          textAnchor='middle'
          y={fontSize * 0.35}
          fontSize={fontSize}
          className={cn('font-mono', SLOT_LOOKS[verdict].text)}
        >
          {text}
        </text>
      </motion.g>
      {badge ? (
        <motion.g
          key={badge}
          initial={hasMoved ? { opacity: 0, scale: 0.4 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={transition}
        >
          <g transform={`translate(${width / 2 - 1} ${-height / 2})`}>
            <SchemaFormMark isGood={badge === 'good'} radius={7} />
          </g>
        </motion.g>
      ) : null}
    </g>
  </>
)
