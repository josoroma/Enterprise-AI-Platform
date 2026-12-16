import type { CSSProperties } from 'react'

import { GroupBalancePerson } from '@/components/labs/group-balance-person'
import { cn } from '@/lib/design/cn'
import type { Figure } from '@/lib/labs/group-balance/types'

/** One person who walks to their place and turns when the answer changes. */
export const GroupBalanceFigure = ({
  x,
  y,
  scale,
  isShown,
  isRight,
  wait,
}: Omit<Figure, 'key'>) => (
  <g
    style={{ transform: `translate(${x}px, ${y}px) scale(${scale})` }}
    className={cn(
      'transition-[transform,opacity] duration-700 ease-in-out',
      !isShown && 'opacity-0',
    )}
  >
    <g
      style={{ '--wait': `${wait}ms` } as CSSProperties}
      className='*:delay-(--wait) motion-reduce:*:delay-0'
    >
      <GroupBalancePerson kind='right' className={isRight ? '' : 'opacity-0'} />
      <GroupBalancePerson kind='wrong' className={isRight ? 'opacity-0' : ''} />
    </g>
  </g>
)
