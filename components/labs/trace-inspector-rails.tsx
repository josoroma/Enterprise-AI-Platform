import { cn } from '@/lib/design/cn'
import { RAILS } from '@/lib/labs/trace-inspector/constants'

type TraceInspectorRailsProps = { isWide: boolean; isPassed: boolean }

/** Two rails on their ties, as long as the box they are in. */
export const TraceInspectorRails = ({
  isWide,
  isPassed,
}: TraceInspectorRailsProps) => (
  <svg
    className={cn(
      'absolute inset-0 size-full',
      isPassed ? 'stroke-signal' : 'stroke-foreground',
    )}
  >
    <line
      {...(isWide
        ? { x1: 0, x2: '100%', y1: '50%', y2: '50%' }
        : { y1: 0, y2: '100%', x1: '50%', x2: '50%' })}
      className={cn(
        '[stroke-width:calc(var(--u)*1.625)]',
        '[stroke-dasharray:calc(var(--u)*0.1875)_calc(var(--u)*0.4375)]',
        isPassed ? 'opacity-35' : 'opacity-20',
      )}
    />
    {RAILS.map((side) => (
      <line
        key={side}
        {...(isWide
          ? { x1: 0, x2: '100%', y1: side, y2: side }
          : { y1: 0, y2: '100%', x1: side, x2: side })}
        className={cn(
          '[stroke-width:calc(var(--u)*0.15)]',
          isPassed ? 'opacity-100' : 'opacity-45',
        )}
      />
    ))}
  </svg>
)
