import { cn } from '@/lib/design/cn'
import type { PriceView } from '@/lib/labs/batch-planner/types'
import { showShare } from '@/lib/labs/batch-planner/view'

type BatchPlannerPriceProps = PriceView

/** Both prices, always side by side: the interval does not change them. */
export const BatchPlannerPrice = ({ label, rows }: BatchPlannerPriceProps) => (
  <div className='grid content-start gap-2 text-sm'>
    <p className='font-medium'>{label}</p>
    <ul className='grid gap-2'>
      {rows.map(({ id, name, share, isCurrent }) => (
        <li key={id} className='grid gap-1'>
          <span
            className={cn(
              'flex items-center justify-between gap-3',
              isCurrent ? 'font-semibold' : 'text-muted-foreground',
            )}
          >
            <span>{name}</span>
            <span className='font-mono tabular-nums'>{showShare(share)}</span>
          </span>
          <span
            className={cn(
              'block h-2 rounded-full outline-1 outline-transparent',
              isCurrent ? 'bg-signal' : 'bg-foreground/25',
            )}
            style={{ width: showShare(share) }}
          />
        </li>
      ))}
    </ul>
  </div>
)
