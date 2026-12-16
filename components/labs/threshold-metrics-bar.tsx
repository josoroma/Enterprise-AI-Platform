type ThresholdMetricsBarProps = {
  /** Shares of the longest bar, from 0 to 1. */
  alerts: number
  perMiss: number
  missed: number
}

/**
 * The cost as a bar: the alerts in one piece, and one block for each missed
 * case, so its width shows how many alerts one miss is worth. A contrast theme
 * draws the alerts as an outline and fills the misses.
 */
export const ThresholdMetricsBar = ({
  alerts,
  perMiss,
  missed,
}: ThresholdMetricsBarProps) => (
  <div
    aria-hidden
    className='flex h-4 overflow-hidden rounded-sm bg-foreground/8 outline-1 outline-transparent'
  >
    {alerts === 0 ? null : (
      <div
        style={{ width: `${alerts * 100}%` }}
        className='bg-signal outline-1 -outline-offset-1 outline-transparent transition-[width] duration-300 ease-in-out'
      />
    )}
    {Array.from({ length: missed }, (_, index) => (
      <div
        key={index}
        style={{ width: `${perMiss * 100}%` }}
        className='border-card bg-destructive not-first:border-l-2 forced-colors:border-[Canvas] forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none'
      />
    ))}
  </div>
)
