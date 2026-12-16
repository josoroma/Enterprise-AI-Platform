import { cn } from '@/lib/design/cn'
import { BREAK_TIES } from '@/lib/labs/trace-inspector/constants'
import type { TrackView } from '@/lib/labs/trace-inspector/types'

type TraceInspectorBreakProps = {
  state: NonNullable<TrackView['break']>['state']
}

/** The piece of track ahead of the train: bent, and then a new one. */
export const TraceInspectorBreak = ({ state }: TraceInspectorBreakProps) => (
  <g
    className={cn(
      'transition-opacity duration-200',
      state === 'hidden' && 'opacity-0',
    )}
  >
    <rect x={14} y={-15} width={32} height={30} className='fill-card' />
    {state === 'mended' ? (
      <g className='stroke-success'>
        {BREAK_TIES.map((x) => (
          <path key={x} d={`M${x} -13v26`} strokeWidth={3} opacity={0.45} />
        ))}
        <path
          d='M13 -7.84h34M13 7.84h34'
          strokeWidth={4}
          strokeLinecap='round'
        />
      </g>
    ) : (
      <g className='stroke-destructive' fill='none' strokeLinecap='round'>
        <path
          d='M17 -12l5 22M33 -13l-3 23M41 -11l3 21'
          strokeWidth={3}
          opacity={0.4}
        />
        <path
          d='M14 -7.84q6 0 10 -7M46 -7.84q-6 0 -11 6M14 7.84q7 0 12 6M46 7.84q-7 0 -11 7'
          strokeWidth={2.5}
        />
      </g>
    )}
  </g>
)
