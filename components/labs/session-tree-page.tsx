import { cn } from '@/lib/design/cn'
import { tracePage } from '@/lib/labs/session-tree/drawing'
import type { Frame, PageView } from '@/lib/labs/session-tree/types'

type SessionTreePageProps = {
  size: Frame['page']
  page: PageView
  x: number
}

/**
 * One file: plain as the session read it, full after it changed, and crossed
 * out where a session still believes the version that is gone.
 */
export const SessionTreePage = ({
  size,
  page: { isNew, isOld, isRead, hasOld },
  x,
}: SessionTreePageProps) => {
  const { width, height } = size
  const { outline, fold, lines } = tracePage(size)
  return (
    <g transform={`translate(${x} ${-height / 2})`}>
      {hasOld ? (
        <path
          d={outline}
          transform={`translate(${-width * 0.22} ${-height * 0.13})`}
          strokeWidth={1.25}
          strokeDasharray='2.5 2'
          className='fill-card stroke-foreground/60'
        />
      ) : null}
      <path
        d={outline}
        strokeWidth={1.25}
        strokeLinejoin='round'
        strokeDasharray={isOld ? '2.5 2' : undefined}
        className={cn(
          isNew ? 'fill-signal stroke-signal' : 'fill-card',
          !isNew && (isOld ? 'stroke-destructive' : 'stroke-foreground/65'),
        )}
      />
      <path
        d={isOld ? fold : `${fold}${lines}`}
        strokeWidth={1.25}
        className={cn(
          'fill-none',
          isNew
            ? 'stroke-card'
            : isOld
              ? 'stroke-destructive'
              : 'stroke-foreground/50',
        )}
      />
      {isOld ? (
        <path
          d={`M${width * 0.22} ${height * 0.38}L${width * 0.78} ${height * 0.8}M${width * 0.78} ${height * 0.38}L${width * 0.22} ${height * 0.8}`}
          strokeWidth={width / 9}
          strokeLinecap='round'
          className='fill-none stroke-destructive'
        />
      ) : null}
      {isRead ? (
        <path
          d={`M1 ${height + 4.5}H${width - 1}`}
          strokeWidth={2.5}
          strokeLinecap='round'
          className='stroke-signal'
        />
      ) : null}
    </g>
  )
}
