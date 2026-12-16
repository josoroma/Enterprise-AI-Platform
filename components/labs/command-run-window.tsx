import { cn } from '@/lib/design/cn'
import {
  COMES_IN,
  ON_ARRIVAL,
  SMALL_TEXT,
  STATUS_STROKES,
} from '@/lib/labs/command-run/constants'
import type { Outcome, Status } from '@/lib/labs/command-run/types'

type CommandRunWindowProps = { status: Status; how: Outcome['how'] }

/**
 * The terminal where the command starts. Without `-p` it keeps a cursor for
 * somebody who is not there.
 */
export const CommandRunWindow = ({ status, how }: CommandRunWindowProps) => (
  <>
    <rect
      x={-19}
      y={-14}
      width={38}
      height={28}
      rx={5}
      strokeWidth={2}
      className={cn(
        'fill-card transition-colors',
        ON_ARRIVAL,
        STATUS_STROKES[status],
      )}
    />
    <path
      d='m-13-5 5 5-5 5'
      strokeWidth={2}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-foreground'
    />
    {status === 'bad' ? (
      <g key={how} className={COMES_IN}>
        <rect
          x={-3}
          y={-5}
          width={6}
          height={11}
          className='animate-[pulse_1s_ease-in-out_4] fill-foreground'
        />
        {how === 'cutoff' ? (
          <path
            d='M32-17v34'
            strokeWidth={4}
            strokeLinecap='round'
            className='stroke-destructive'
          />
        ) : (
          <g
            strokeWidth={1.75}
            strokeDasharray='3 2.5'
            className='fill-card stroke-foreground/70'
          >
            <path d='M30 15c0-15 20-15 20 0z' />
            <circle cx={40} cy={-7} r={6} />
          </g>
        )}
      </g>
    ) : (
      <text
        key='print'
        x={4.5}
        y={4.25}
        textAnchor='middle'
        fontSize={12}
        className={cn(
          'fill-foreground font-mono font-medium',
          COMES_IN,
          SMALL_TEXT,
        )}
      >
        -p
      </text>
    )}
  </>
)
