import type { CSSProperties } from 'react'

import { CommandRunDial } from '@/components/labs/command-run-dial'
import { CommandRunMark } from '@/components/labs/command-run-mark'
import { CommandRunPage } from '@/components/labs/command-run-page'
import { CommandRunSheet } from '@/components/labs/command-run-sheet'
import { CommandRunWindow } from '@/components/labs/command-run-window'
import { cn } from '@/lib/design/cn'
import { BEAT, MARK_PLACES, STATIONS } from '@/lib/labs/command-run/constants'
import { placeStations } from '@/lib/labs/command-run/drawing'
import type { LaneView, Strip } from '@/lib/labs/command-run/types'

type CommandRunStripProps = {
  strip: Strip
  lane: LaneView
  tries: number
  className?: string
}

/**
 * How far a run gets. The line grows from where the last command left it, and
 * each station lights up when the run goes by.
 */
export const CommandRunStrip = ({
  strip,
  lane: { way, run, outcome, from, to },
  tries,
  className,
}: CommandRunStripProps) => {
  const { width, height } = strip
  const places = placeStations(strip)
  const [first = 0] = places
  const last = places.at(-1) ?? width
  const at = places[to] ?? first
  const ride = { transitionDuration: `${Math.abs(to - from) * BEAT}s` }
  return (
    <svg
      role='img'
      aria-label={way}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('w-full', className)}
    >
      <g transform={`translate(0 ${height / 2})`}>
        <path
          d={`M${first} 0H${last}`}
          strokeWidth={2}
          strokeDasharray='1 6'
          strokeLinecap='round'
          className='stroke-foreground/50'
        />
        <g transform={`translate(${first} 0)`}>
          <path
            d={`M0 0H${last - first}`}
            strokeWidth={3}
            style={{
              ...ride,
              transform: `scaleX(${to / (places.length - 1)})`,
            }}
            className='stroke-signal transition-transform ease-linear motion-reduce:transition-none'
          />
        </g>
        <circle
          r={5}
          style={{ ...ride, transform: `translateX(${at}px)` }}
          className='fill-signal transition-transform ease-linear motion-reduce:transition-none'
        />
        {places.map((x, index) => {
          const status =
            index > to
              ? 'ahead'
              : index < to
                ? 'passed'
                : outcome.isGood
                  ? 'good'
                  : 'bad'
          const delay = Math.max(0, index - Math.min(from, to)) * BEAT
          return (
            <g
              key={x}
              transform={`translate(${x} 0)`}
              style={
                {
                  '--delay': `${index > from ? delay : 0}s`,
                } as CSSProperties
              }
            >
              {index === 0 ? (
                <CommandRunWindow status={status} how={outcome.how} />
              ) : index === 1 ? (
                <CommandRunDial status={status} outcome={outcome} run={run} />
              ) : index === 2 ? (
                <CommandRunSheet status={status} how={outcome.how} />
              ) : (
                <CommandRunPage status={status} outcome={outcome} run={run} />
              )}
              {index === to ? (
                <CommandRunMark
                  key={tries}
                  isGood={outcome.isGood}
                  {...MARK_PLACES[STATIONS[index] ?? 'start']}
                />
              ) : null}
            </g>
          )
        })}
      </g>
    </svg>
  )
}
