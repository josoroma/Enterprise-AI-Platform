import { CostMeterBadge } from '@/components/labs/cost-meter-badge'
import { cn } from '@/lib/design/cn'
import type { OrderRow } from '@/lib/labs/cost-meter/types'

type CostMeterSampleProps = Pick<
  OrderRow,
  'letter' | 'dash' | 'isCheapest' | 'isLate'
>

/** The end of a plan's line with its letter, as the chart draws it. */
export const CostMeterSample = ({
  letter,
  dash,
  isCheapest,
  isLate,
}: CostMeterSampleProps) => (
  <svg aria-hidden viewBox='-38 -10 48 20' className='h-5 w-12 text-[12.5px]'>
    <line
      x1={-38}
      x2={-9}
      strokeDasharray={dash}
      className={cn(
        isCheapest
          ? 'stroke-signal stroke-3'
          : isLate
            ? 'stroke-muted-foreground stroke-[1.75]'
            : 'stroke-foreground/75 stroke-[1.75]',
      )}
    />
    <CostMeterBadge
      letter={letter}
      radius={9}
      isCheapest={isCheapest}
      isLate={isLate}
    />
  </svg>
)
