import { cn } from '@/lib/design/cn'
import { BADGES } from '@/lib/labs/dataset-curator/constants'
import type { Status } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorBadgeProps = { status: Status; x?: number; y?: number }

/** A pencil on what was fixed and a mark on what stays with a problem. */
export const DatasetCuratorBadge = ({
  status,
  x = 0,
  y = 0,
}: DatasetCuratorBadgeProps) => {
  const badge = BADGES[status]
  return badge ? (
    <g transform={`translate(${x} ${y})`}>
      <circle r={8} className={cn('stroke-card stroke-[1.5]', badge.look)} />
      <path
        d={badge.path}
        strokeWidth={badge.weight}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-background'
      />
    </g>
  ) : null
}
