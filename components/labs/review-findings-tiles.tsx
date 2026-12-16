import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import type { TileView } from '@/lib/labs/review-findings/types'

type ReviewFindingsTilesProps = { tiles: readonly TileView[] }

/** The three numbers of the week. */
export const ReviewFindingsTiles = ({ tiles }: ReviewFindingsTilesProps) => (
  <dl className='grid grid-cols-3 gap-2'>
    {tiles.map(({ id, label, value, isGood }) => (
      <div
        key={id}
        className='flex flex-col justify-between gap-1 rounded-2xl border px-2 py-2 @[40rem]:px-4'
      >
        <dt className='text-xs leading-tight text-balance text-muted-foreground @[40rem]:text-sm'>
          {label}
        </dt>
        <dd className='flex flex-wrap items-center gap-x-1 text-lg leading-tight font-semibold tabular-nums @[40rem]:text-xl'>
          {value}
          {isGood === undefined ? null : isGood ? (
            <CheckIcon className='size-4 text-success @[40rem]:size-5' />
          ) : (
            <CrossIcon className='size-4 text-destructive @[40rem]:size-5' />
          )}
        </dd>
      </div>
    ))}
  </dl>
)
