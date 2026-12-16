import { cn } from '@/lib/design/cn'
import {
  MARKS,
  SMALL_TEXT,
  TRACK_TOKENS,
} from '@/lib/labs/retry-loop/constants'
import { placeBlocks } from '@/lib/labs/retry-loop/geometry'
import type { DrawingView, Frame } from '@/lib/labs/retry-loop/types'

type RetryLoopTrackProps = Pick<DrawingView, 'blocks' | 'retries' | 'total'> & {
  frame: Frame
}

/** Every retry of the lab in a row, as long as what it cost. */
export const RetryLoopTrack = ({
  frame,
  blocks,
  retries,
  total,
}: RetryLoopTrackProps) => {
  const { inner, track, label } = frame
  const places = placeBlocks(
    blocks.map(({ tokens }) => tokens),
    inner,
    TRACK_TOKENS,
  )
  return (
    <g transform={`translate(0 ${track.y})`}>
      <text
        y={-label * 0.6}
        fontSize={label}
        className={cn('fill-foreground font-medium', SMALL_TEXT)}
      >
        {retries}
      </text>
      <text
        x={inner}
        y={-label * 0.6}
        textAnchor='end'
        fontSize={label}
        className={cn('fill-foreground', SMALL_TEXT)}
      >
        {total}
      </text>
      <rect
        width={inner}
        height={track.height}
        rx={4}
        strokeWidth={1}
        className='fill-secondary stroke-foreground/35'
      />
      {blocks.map(({ isUseful }, index) => {
        const { x = 0, width = 0 } = places[index] ?? {}
        return (
          <g key={index} transform={`translate(${x + 1} 0)`}>
            <rect
              width={width}
              height={track.height}
              rx={3}
              className={isUseful ? 'fill-success' : 'fill-destructive'}
            />
            {width < 12 ? null : (
              <path
                d={MARKS[isUseful ? 'good' : 'bad']}
                transform={`translate(${width / 2} ${track.height / 2})`}
                strokeWidth={1.75}
                strokeLinecap='round'
                strokeLinejoin='round'
                className='fill-none stroke-card'
              />
            )}
          </g>
        )
      })}
    </g>
  )
}
