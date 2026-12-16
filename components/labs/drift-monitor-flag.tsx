import { cn } from '@/lib/design/cn'
import type { PlacedFlag } from '@/lib/labs/drift-monitor/types'

type DriftMonitorFlagProps = {
  flag: PlacedFlag
  /** Where the pole stands. */
  y: number
}

/** A retraining. A date that has not come yet is only an outline. */
export const DriftMonitorFlag = ({
  flag: { x, isPlanned },
  y,
}: DriftMonitorFlagProps) => (
  <g transform={`translate(${x} ${y})`}>
    <path
      d='M0 0V-19L8.5 -14.5L0 -10'
      className={cn(
        'origin-bottom-left stroke-[1.5] transition-[fill,scale] duration-200 [stroke-linejoin:round] transform-fill starting:scale-y-0',
        isPlanned
          ? 'fill-card stroke-muted-foreground'
          : 'fill-signal stroke-signal',
      )}
    />
  </g>
)
