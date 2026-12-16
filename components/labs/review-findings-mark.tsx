import { cn } from '@/lib/design/cn'
import { FADE, SHAPES } from '@/lib/labs/review-findings/constants'
import type { Kind, Status } from '@/lib/labs/review-findings/types'

type ReviewFindingsMarkProps = {
  kind: Kind
  status: Status
  isLast?: boolean
}

/**
 * One finding, around its center. The shape says what it is, and the fill
 * whether somebody read it. What the review did not report leaves a dot, or an
 * empty outline when it was a serious bug.
 */
export const ReviewFindingsMark = ({
  kind,
  status,
  isLast = false,
}: ReviewFindingsMarkProps) => {
  const isRead = status === 'read'
  if (kind === 'serious')
    return (
      <g strokeLinecap='round' strokeLinejoin='round'>
        <path
          d={SHAPES.serious}
          strokeWidth={1.5}
          strokeDasharray={status === 'hidden' ? '2.4 2.6' : undefined}
          className={cn(
            FADE,
            isRead
              ? 'fill-foreground stroke-foreground'
              : status === 'unread'
                ? 'fill-card stroke-muted-foreground'
                : 'fill-transparent stroke-destructive',
          )}
        />
        {status === 'hidden' ? null : (
          <path
            d={SHAPES.alert}
            strokeWidth={1.9}
            className={cn(
              'fill-none',
              FADE,
              isRead ? 'stroke-card' : 'stroke-muted-foreground',
            )}
          />
        )}
      </g>
    )
  if (status === 'hidden')
    return <circle r={SHAPES.dot} className='fill-muted-foreground' />
  if (kind === 'minor')
    return (
      <circle
        r={SHAPES.minor}
        strokeWidth={1.5}
        className={cn(
          FADE,
          isRead
            ? 'fill-signal stroke-signal'
            : 'fill-card stroke-muted-foreground',
        )}
      />
    )
  return (
    <>
      {isLast ? (
        <circle
          r={SHAPES.last}
          strokeWidth={1.4}
          className='fill-card stroke-destructive'
        />
      ) : null}
      <path
        d={SHAPES.cross}
        strokeWidth={isRead ? 2.3 : 1.5}
        strokeLinecap='round'
        className={cn(
          'fill-none',
          FADE,
          isRead ? 'stroke-destructive' : 'stroke-muted-foreground',
        )}
      />
    </>
  )
}
