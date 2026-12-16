import { RetryLoopAttempt } from '@/components/labs/retry-loop-attempt'
import { RetryLoopCheck } from '@/components/labs/retry-loop-check'
import { RetryLoopDocument } from '@/components/labs/retry-loop-document'
import { RetryLoopRequest } from '@/components/labs/retry-loop-request'
import { RetryLoopTrack } from '@/components/labs/retry-loop-track'
import { cn } from '@/lib/design/cn'
import type { DrawingView, Frame } from '@/lib/labs/retry-loop/types'

type RetryLoopDrawingProps = DrawingView & { frame: Frame; className?: string }

/** One lap of the loop at one size. */
export const RetryLoopDrawing = ({
  frame,
  className,
  ...view
}: RetryLoopDrawingProps) => (
  <svg
    role='img'
    aria-label={view.description}
    viewBox={`0 0 ${frame.width} ${frame.height}`}
    className={cn('w-full overflow-visible', className)}
  >
    <RetryLoopRequest frame={frame} {...view} />
    <RetryLoopDocument frame={frame} {...view} />
    <RetryLoopAttempt frame={frame} {...view} />
    <RetryLoopCheck frame={frame} {...view} />
    <RetryLoopTrack frame={frame} {...view} />
  </svg>
)
