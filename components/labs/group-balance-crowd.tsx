import { GroupBalanceFigure } from '@/components/labs/group-balance-figure'
import { GroupBalancePerson } from '@/components/labs/group-balance-person'
import { GroupBalanceScore } from '@/components/labs/group-balance-score'
import { cn } from '@/lib/design/cn'
import { formatPercent } from '@/lib/format/utils'
import { AIM, CROWD, EVERYONE } from '@/lib/labs/group-balance/constants'
import {
  funnelPath,
  LINE_NAME,
  LINE_PATH,
  MIX,
  placeEveryone,
} from '@/lib/labs/group-balance/drawing'
import type { Figure, Scores } from '@/lib/labs/group-balance/types'

type GroupBalanceCrowdProps = {
  figures: readonly Figure[]
  scores: Scores
  isOpen: boolean
  names: { many: string; few: string; all: string; mix: string }
  picture: string
}

/** Everyone in one crowd with one number, or each group with its own. */
export const GroupBalanceCrowd = ({
  figures,
  scores,
  isOpen,
  names,
  picture,
}: GroupBalanceCrowdProps) => {
  const { name, score } = placeEveryone(names.all, isOpen)
  return (
    <svg
      role='img'
      aria-label={picture}
      viewBox={`0 0 ${CROWD.width} ${CROWD.height}`}
      className='block h-auto w-full select-none'
    >
      <text
        style={{ transform: `translate(${name.x}px, ${name.y}px)` }}
        className='fill-foreground text-[15px] font-medium transition-transform duration-700 ease-in-out @min-[19rem]/lab:text-[14px]'
      >
        {names.all}
      </text>
      {/* It steps aside only on its way up, between the name and the crowd. */}
      <g
        style={{ transform: `translateX(${score.x}px)` }}
        className={cn(
          'transition-transform duration-150 motion-reduce:delay-0',
          isOpen ? 'delay-180 ease-out' : 'delay-330 ease-in',
        )}
      >
        <text
          style={{
            transform: `translateY(${score.y}px) scale(${score.scale})`,
          }}
          fontSize={EVERYONE.scoreSize}
          className='fill-foreground font-semibold tabular-nums transition-transform duration-700 ease-in-out'
        >
          {formatPercent(scores.all / 100)}
        </text>
      </g>
      <g
        className={cn(
          'transition-opacity',
          isOpen
            ? 'delay-300 duration-500 motion-reduce:delay-0'
            : 'opacity-0 duration-200',
        )}
      >
        <text
          x={CROWD.width}
          y={CROWD.mix.nameY}
          textAnchor='end'
          className='fill-foreground text-[15px] @min-[19rem]/lab:text-[12px]'
        >
          {names.mix}
        </text>
        <path d={funnelPath('many')} className='fill-foreground/7' />
        <path d={funnelPath('few')} className='fill-foreground/20' />
        {MIX.map(({ x, group }) => (
          <g key={x} transform={`translate(${x} ${CROWD.mix.y})`}>
            <GroupBalancePerson kind={group} />
          </g>
        ))}
        <GroupBalanceScore
          x={CROWD.left.many}
          name={names.many}
          score={scores.many}
        />
        <GroupBalanceScore
          x={CROWD.left.few}
          name={names.few}
          score={scores.few}
        />
        <path
          d={LINE_PATH}
          strokeDasharray='4 3'
          className='stroke-foreground stroke-[1.25]'
        />
        <text
          {...LINE_NAME}
          textAnchor='middle'
          className='fill-foreground text-[15px] font-medium @min-[19rem]/lab:text-[12px]'
        >
          {formatPercent(AIM / 100)}
        </text>
      </g>
      {figures.map(({ key, ...figure }) => (
        <GroupBalanceFigure key={key} {...figure} />
      ))}
    </svg>
  )
}
