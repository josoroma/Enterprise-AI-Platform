import { cn } from '@/lib/design/cn'
import {
  COMES_IN,
  DIAL,
  ON_ARRIVAL,
  SMALL_TEXT,
} from '@/lib/labs/command-run/constants'
import { markDial, turnAngle } from '@/lib/labs/command-run/drawing'
import type { Outcome, Run, Status } from '@/lib/labs/command-run/types'

type CommandRunDialProps = { status: Status; outcome: Outcome; run: Run }

/** Claude's turns, one mark each, and the bar where a cap would stop them. */
export const CommandRunDial = ({
  status,
  outcome,
  run,
}: CommandRunDialProps) => {
  const isReached = status !== 'ahead'
  const done =
    status === 'bad'
      ? 'stroke-destructive'
      : status === 'good'
        ? 'stroke-success'
        : 'stroke-signal'
  return (
    <>
      <circle r={21} className='fill-card' />
      <circle
        r={16.5}
        strokeWidth={2}
        className={cn(
          'fill-none stroke-foreground/50 transition-opacity [stroke-dasharray:3_3]',
          ON_ARRIVAL,
          isReached && 'opacity-0',
        )}
      />
      {isReached ? (
        <g key={`${outcome.how} ${outcome.turns}`} className={COMES_IN}>
          <g
            className={cn(
              outcome.how === 'endless' &&
                '[transform-origin:0_0] animate-[spin_1.5s_linear_3]',
            )}
          >
            {markDial(outcome, run.turns).map(({ angle, kind }) => (
              <path
                key={angle}
                d={`M0 ${-DIAL.inner}V${-DIAL.outer}`}
                transform={`rotate(${angle})`}
                strokeWidth={2}
                className={
                  kind === 'done'
                    ? done
                    : kind === 'missing'
                      ? 'stroke-destructive/50 [stroke-dasharray:1.2_1.2]'
                      : 'stroke-foreground/20'
                }
              />
            ))}
          </g>
          {outcome.cap === null ? null : (
            <path
              d={`M0 ${-DIAL.inner + 2}V${-DIAL.outer - 3}`}
              transform={`rotate(${turnAngle(outcome.cap)})`}
              strokeWidth={3}
              strokeLinecap='round'
              className='stroke-foreground'
            />
          )}
          <text
            y={4.25}
            textAnchor='middle'
            fontSize={12}
            className={cn(
              'fill-foreground font-mono font-medium tracking-tighter',
              SMALL_TEXT,
            )}
          >
            {outcome.turns}
          </text>
        </g>
      ) : null}
    </>
  )
}
