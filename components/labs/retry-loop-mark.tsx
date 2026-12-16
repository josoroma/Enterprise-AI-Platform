import { MARKS } from '@/lib/labs/retry-loop/constants'
import type { Mark } from '@/lib/labs/retry-loop/types'

type RetryLoopMarkProps = { x: number; y: number; mark: Mark }

/** A check or a cross where the line of a field ends. */
export const RetryLoopMark = ({ x, y, mark }: RetryLoopMarkProps) => (
  <g transform={`translate(${x} ${y})`}>
    <g className='origin-center animate-pop [transform-box:fill-box]'>
      <circle
        r={7.5}
        strokeWidth={2}
        className={
          mark === 'good'
            ? 'fill-success stroke-card'
            : 'fill-destructive stroke-card'
        }
      />
      <path
        d={MARKS[mark]}
        strokeWidth={1.75}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-card'
      />
    </g>
  </g>
)
