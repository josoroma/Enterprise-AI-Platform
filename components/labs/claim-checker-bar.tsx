import { ClaimCheckerSegment } from '@/components/labs/claim-checker-segment'
import { ClaimCheckerTally } from '@/components/labs/claim-checker-tally'
import { cn } from '@/lib/design/cn'
import { BAR_TRANSITION } from '@/lib/labs/claim-checker/constants'
import type { BarDrawing } from '@/lib/labs/claim-checker/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'

type ClaimCheckerBarProps = {
  drawing: BarDrawing
  isEmpty: boolean
  isStill: boolean
  className: string
}

/**
 * A score as a bar made of the claims themselves. Those that count are filled
 * and go first, so the filled part is as long as the score.
 */
export const ClaimCheckerBar = ({
  drawing: { frame, height, segments, threshold, goal },
  isEmpty,
  isStill,
  className,
}: ClaimCheckerBarProps) => {
  const transition = isStill ? STILL_TRANSITION : BAR_TRANSITION
  const top = (height - frame.barHeight) / 2
  return (
    <svg
      aria-hidden
      viewBox={`0 0 ${frame.width} ${height}`}
      fontSize={frame.fontSize}
      className={cn('h-auto w-full', className)}
    >
      {isEmpty ? (
        <rect
          x={1}
          y={top + 1}
          width={frame.width - 2}
          height={frame.barHeight - 2}
          rx={6}
          className='fill-none stroke-foreground/50 [stroke-dasharray:4_3]'
        />
      ) : null}
      {segments.map((segment) => (
        <ClaimCheckerSegment
          key={segment.id}
          segment={segment}
          y={top}
          height={frame.barHeight}
          transition={transition}
        />
      ))}
      <path d={`M${goal} 0V${height}`} className='stroke-card stroke-5' />
      <path
        d={`M${goal} 0V${height}`}
        className='stroke-foreground stroke-2 [stroke-dasharray:2_3]'
      />
      <path d={`M${threshold} 0V${height}`} className='stroke-card stroke-6' />
      <path
        d={`M${threshold} 0V${height}`}
        className='stroke-foreground stroke-[2.5]'
      />
      {/* Last, because a line can pass over a number on its way. */}
      {segments.map((segment) => (
        <ClaimCheckerTally
          key={segment.id}
          segment={segment}
          y={height / 2}
          transition={transition}
        />
      ))}
    </svg>
  )
}
