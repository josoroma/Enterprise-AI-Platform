import { BoundaryTrainerShape } from '@/components/labs/boundary-trainer-shape'
import { cn } from '@/lib/design/cn'
import type { Mark } from '@/lib/labs/boundary-trainer/types'

type BoundaryTrainerMarkProps = {
  mark: Mark
  radius: number
  isDim: boolean
  isPointed: boolean
}

/** The ring and the cross leave the moment the line passes the example. */
export const BoundaryTrainerMark = ({
  mark: { x, y, kind, yes, isWrong, isRelabeled },
  radius,
  isDim,
  isPointed,
}: BoundaryTrainerMarkProps) => (
  <g transform={`translate(${x} ${y})`}>
    {isPointed ? (
      <circle r={radius + 7} className='fill-signal/15 stroke-signal' />
    ) : null}
    <g
      className={cn(
        'transition-opacity duration-200',
        kind === 'fresh' && 'starting:opacity-0',
        isDim && 'opacity-50',
      )}
    >
      <circle
        r={radius + 3.25}
        className={cn(
          'fill-card stroke-destructive stroke-[1.75] transition-opacity duration-200',
          isWrong ? 'opacity-100' : 'opacity-0',
        )}
      />
      <BoundaryTrainerShape
        kind={kind}
        yes={yes}
        radius={radius}
        isWrong={isWrong}
      />
      {isRelabeled ? (
        <g transform={`translate(${radius} ${-radius})`}>
          <BoundaryTrainerShape kind='example' yes={!yes} radius={4.75} />
        </g>
      ) : null}
    </g>
  </g>
)
