import { cn } from '@/lib/design/cn'

type ThresholdMetricsMarkProps = {
  /** One or many marks, as a path. */
  path: string
  isHit: boolean
  isAlert: boolean
  /** Half the size of a mark. */
  half: number
  /** How long to wait for the line to get here, in seconds. */
  wait?: number
}

/**
 * Cases that matter are diamonds, empty when the model misses them. The others
 * are dots, gray until the model gives a false alarm.
 */
export const ThresholdMetricsMark = ({
  path,
  isHit,
  isAlert,
  half,
  wait = 0,
}: ThresholdMetricsMarkProps) => (
  <path
    d={path}
    strokeLinecap='round'
    strokeLinejoin='round'
    strokeWidth={isHit ? half / 4 : half * 2}
    style={{ transitionDelay: `${wait}s` }}
    className={cn(
      'transition-colors duration-200',
      isHit && isAlert && 'fill-signal stroke-signal',
      isHit && !isAlert && 'fill-card stroke-destructive',
      !isHit && 'fill-none',
      !isHit && (isAlert ? 'stroke-destructive' : 'stroke-foreground/45'),
    )}
  />
)
