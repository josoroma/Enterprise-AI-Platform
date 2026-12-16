import { motion } from 'motion/react'

import { cn } from '@/lib/design/cn'
import {
  LINE_LOOKS,
  MARKS,
  SECONDS,
  SMALL_TEXT,
} from '@/lib/labs/code-explorer/constants'
import type { Frame, Row } from '@/lib/labs/code-explorer/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'

type CodeExplorerRowProps = {
  row: Row
  frame: Frame
  turn: number
  still: boolean
}

/** A file: its path, and its page on its side with a bar for each line. */
export const CodeExplorerRow = ({
  row: { mark, name, folder, y, page, bars, delay, ...row },
  frame,
  turn,
  still,
}: CodeExplorerRowProps) => {
  const { strip } = frame
  const arrive = (late = 0) =>
    still
      ? STILL_TRANSITION
      : {
          duration: SECONDS.line,
          delay: delay + late,
          ease: 'easeOut' as const,
        }
  return (
    <g>
      {row.isNew ? (
        <motion.rect
          key={turn}
          x={frame.name - 4}
          y={y - strip.height / 2 - 1}
          width={row.nameWidth + 8}
          height={strip.height + 2}
          rx={4}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={arrive()}
          className='fill-signal/14'
        />
      ) : null}
      {mark ? (
        <motion.path
          key={mark}
          d={MARKS[mark]}
          strokeWidth={2}
          strokeLinecap='round'
          strokeLinejoin='round'
          initial={{ x: frame.mark, y, scale: 0.3, opacity: 0 }}
          animate={{ x: frame.mark, y, scale: 1, opacity: 1 }}
          transition={arrive(SECONDS.line)}
          className={cn(
            'fill-none',
            mark === 'right' ? 'stroke-success' : 'stroke-destructive',
          )}
        />
      ) : null}
      <text
        x={frame.name}
        y={y}
        dominantBaseline='central'
        fontSize={frame.fontSize}
        className={cn('font-mono', SMALL_TEXT)}
      >
        <tspan className='fill-muted-foreground'>{folder}</tspan>
        <tspan
          style={{ transitionDelay: still ? '0s' : `${delay}s` }}
          className={cn(
            'transition-[fill,font-weight] duration-200',
            row.isKnown
              ? 'fill-foreground font-semibold'
              : 'fill-muted-foreground',
          )}
        >
          {name}
        </tspan>
      </text>
      <rect
        x={page.x - 1}
        y={y - strip.height / 2 - 1}
        width={page.width + 2}
        height={strip.height + 2}
        rx={2.5}
        className='fill-muted stroke-foreground/15'
      />
      {bars.map(({ at, look, ...bar }) =>
        look === 'unseen' || look === 'seen' ? (
          <rect key={at} {...bar} rx={0.8} className={LINE_LOOKS[look]} />
        ) : (
          <motion.rect
            key={`${at}-${turn}-${look}`}
            {...bar}
            rx={0.8}
            initial={{ opacity: 0, scaleY: 0.2 }}
            animate={{ opacity: 1, scaleY: 1 }}
            transition={arrive((at / bars.length) * SECONDS.line)}
            className={LINE_LOOKS[look]}
          />
        ),
      )}
    </g>
  )
}
