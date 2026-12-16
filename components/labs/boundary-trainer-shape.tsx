import { cn } from '@/lib/design/cn'
import type { MarkKind } from '@/lib/labs/boundary-trainer/types'

type BoundaryTrainerShapeProps = {
  kind: MarkKind
  /** The cross of a wrong one takes the place of the dot. */
  isWrong?: boolean
  /** A circle is one class and a square the other. */
  yes: boolean
  radius: number
}

/**
 * An example around 0, 0. New cases are hollow, and those of the group that
 * was missing have a dot.
 */
export const BoundaryTrainerShape = ({
  kind,
  yes,
  radius,
  isWrong = false,
}: BoundaryTrainerShapeProps) => {
  const style = cn(
    kind === 'fresh'
      ? cn(
          'fill-card stroke-[2.5]',
          yes ? 'stroke-signal' : 'stroke-foreground',
        )
      : cn('stroke-card stroke-[1.5]', yes ? 'fill-signal' : 'fill-foreground'),
  )
  const half = radius * 0.88
  return (
    <>
      {yes ? (
        <circle r={radius} className={style} />
      ) : (
        <rect
          x={-half}
          y={-half}
          width={2 * half}
          height={2 * half}
          rx={1.5}
          className={style}
        />
      )}
      {kind === 'missing' && !isWrong ? (
        <circle r={radius * 0.36} className='fill-card' />
      ) : null}
      {isWrong ? (
        <path
          d='M-2.6 -2.6 2.6 2.6M-2.6 2.6 2.6 -2.6'
          strokeLinecap='round'
          className={cn(
            'stroke-[1.75]',
            kind === 'fresh' ? 'stroke-destructive' : 'stroke-card',
          )}
        />
      ) : null}
    </>
  )
}
