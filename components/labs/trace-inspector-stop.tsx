import { cn } from '@/lib/design/cn'
import type { StopView } from '@/lib/labs/trace-inspector/types'

/** The platform of a step, and an arrow back when the failure came from before. */
export const TraceInspectorStop = ({
  look,
  pointsBack,
}: Omit<StopView, 'spot'>) => (
  <>
    <rect
      x={-14}
      y={18.5}
      width={28}
      height={4}
      rx={2}
      className={cn(
        'transition-colors duration-300',
        look === 'ahead' && 'fill-foreground/50',
        look === 'passed' && 'fill-signal',
        look === 'failed' && 'fill-destructive',
        look === 'mended' && 'fill-success',
      )}
    />
    {pointsBack ? (
      <path
        d='M16 -21H-16m7 -5.5l-7 5.5l7 5.5'
        fill='none'
        strokeWidth={2.25}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='stroke-destructive'
      />
    ) : null}
  </>
)
