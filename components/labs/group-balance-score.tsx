import { cn } from '@/lib/design/cn'
import { AIM, CHECK_PATH, CROWD } from '@/lib/labs/group-balance/constants'
import { formatPercent } from '@/lib/format/utils'

type GroupBalanceScoreProps = {
  x: number
  name: string
  score: number
}

/** The name and the number over the crowd of one group. */
export const GroupBalanceScore = ({
  x,
  name,
  score,
}: GroupBalanceScoreProps) => {
  const isEnough = score >= AIM
  return (
    <g transform={`translate(${x} 0)`}>
      <text
        y={CROWD.nameY}
        className='fill-foreground text-[15px] font-medium @min-[19rem]/lab:text-[14px]'
      >
        {name}
      </text>
      <text
        y={CROWD.scoreY}
        fontSize={26}
        className='fill-foreground font-semibold tabular-nums'
      >
        {formatPercent(score / 100)}
      </text>
      <path
        d={CHECK_PATH}
        strokeWidth={3}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn(
          'fill-none stroke-success transition-opacity duration-300',
          !isEnough && 'opacity-0',
        )}
      />
    </g>
  )
}
