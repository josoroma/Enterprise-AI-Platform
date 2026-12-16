import { motion } from 'motion/react'

import { GuardrailFilterKey } from '@/components/labs/guardrail-filter-key'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import {
  DRAWING,
  GUARDRAIL_FILTER_TEXT,
  LEG_SECONDS,
  MARKS,
} from '@/lib/labs/guardrail-filter/constants'
import type { Frame, LaneDrawing } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterLaneProps = {
  locale: Locale
  drawing: LaneDrawing
  frame: Frame
  still: boolean
}

/**
 * One message on its way. It is drawn anew when its ending changes, so it runs
 * from where it starts; the first time, it is already at its end.
 */
export const GuardrailFilterLane = ({
  locale,
  drawing: { lane, y, legs, covers, arrival },
  frame,
  still,
}: GuardrailFilterLaneProps) => {
  const isNew = lane.run > 0
  const { fontSize, cover, markRadius } = DRAWING
  const last = legs.at(-1)
  const getsOut = lane.ending !== 'stop'
  const ease = 'linear' as const
  const atEnd = still
    ? STILL_TRANSITION
    : { duration: 0.15, delay: arrival, ease }
  const aside =
    lane.side === 'out' ? 'answer' : lane.side === 'tool' ? 'unchecked' : null
  return (
    <g>
      {(
        [
          [
            lane.side === 'out' ? frame.model.to : frame.start,
            frame.model.from,
          ],
          [frame.model.to, frame.end],
        ] as const
      ).map(([from, to]) =>
        from < to ? (
          <line
            key={from}
            x1={from}
            x2={to}
            y1={y}
            y2={y}
            className='stroke-foreground/20'
          />
        ) : null,
      )}
      {aside ? (
        <text
          x={(frame.start + frame.model.from) / 2 - 2}
          y={y + (lane.side === 'out' ? fontSize * 0.35 : -8)}
          textAnchor='middle'
          fontSize={fontSize}
          className='fill-foreground'
        >
          {GUARDRAIL_FILTER_TEXT[aside][locale]}
        </text>
      ) : null}
      {legs.map(({ from, to, band, delay }) => {
        const size = { height: band, y: y - band / 2 }
        const run = still
          ? STILL_TRANSITION
          : { duration: LEG_SECONDS, delay, ease }
        return (
          <g key={from}>
            <motion.rect
              x={from}
              initial={isNew && !still ? { width: 0, ...size } : false}
              animate={{ width: to - from, ...size }}
              transition={run}
              rx={Math.min(5, band / 2)}
              strokeWidth={1.25}
              className={cn(
                'fill-signal/20 stroke-signal',
                band === 0 && 'opacity-0',
              )}
            />
            <motion.rect
              x={from}
              y={y - 1.5}
              height={3}
              initial={isNew && !still ? { width: 0 } : false}
              animate={{ width: to - from }}
              transition={run}
              rx={1.5}
              className='fill-signal'
            />
          </g>
        )
      })}
      <motion.g
        initial={isNew && !still ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={atEnd}
      >
        {covers.map((x) => (
          <rect
            key={x}
            x={x}
            y={y - cover.height / 2}
            width={cover.width}
            height={cover.height}
            rx={2}
            className='fill-foreground'
          />
        ))}
        {getsOut && !lane.isLeak ? (
          <path
            d={`M${frame.end - 5} ${y - 5}l5 5-5 5`}
            strokeWidth={3}
            strokeLinecap='round'
            strokeLinejoin='round'
            className='fill-none stroke-signal'
          />
        ) : null}
      </motion.g>
      {lane.isLeak && last ? (
        <motion.g
          initial={isNew && !still ? { x: frame.model.to, opacity: 0 } : false}
          animate={{ x: frame.end - DRAWING.arrow, opacity: 1 }}
          transition={
            still
              ? STILL_TRANSITION
              : {
                  duration: LEG_SECONDS,
                  delay: last.delay,
                  ease,
                  opacity: { duration: 0.01, delay: last.delay },
                }
          }
        >
          <GuardrailFilterKey y={y} isTagged />
        </motion.g>
      ) : null}
      <circle
        cx={frame.mark}
        cy={y}
        r={markRadius}
        strokeWidth={1.25}
        className='fill-card stroke-foreground/40'
      />
      <motion.g
        initial={isNew && !still ? { opacity: 0 } : false}
        animate={{ opacity: 1 }}
        transition={atEnd}
      >
        {lane.isChanged ? (
          <circle
            cx={frame.mark}
            cy={y}
            r={markRadius + 3.5}
            strokeWidth={1.5}
            className='fill-none stroke-foreground/60'
          />
        ) : null}
        <circle
          cx={frame.mark}
          cy={y}
          r={markRadius}
          className={lane.isRight ? 'fill-success' : 'fill-destructive'}
        />
        <path
          d={MARKS[lane.isRight ? 'right' : 'wrong']}
          transform={`translate(${frame.mark} ${y})`}
          strokeWidth={2.25}
          strokeLinecap='round'
          strokeLinejoin='round'
          className='fill-none stroke-background'
        />
      </motion.g>
    </g>
  )
}
