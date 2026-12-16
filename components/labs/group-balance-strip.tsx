import { GroupBalancePerson } from '@/components/labs/group-balance-person'
import { cn } from '@/lib/design/cn'
import { placeExamples } from '@/lib/labs/group-balance/drawing'

type GroupBalanceStripProps = {
  share: number
  size: 'narrow' | 'wide'
  className?: string
}

/** The training examples. One of them changes group at each step. */
export const GroupBalanceStrip = ({
  share,
  size,
  className,
}: GroupBalanceStripProps) => {
  const { width, height, people } = placeExamples(share, size)
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={cn('h-auto w-full', className)}
    >
      {people.map(({ x, y, group }) => (
        <g key={`${x} ${y}`} transform={`translate(${x} ${y})`}>
          <GroupBalancePerson kind={group} />
        </g>
      ))}
    </svg>
  )
}
