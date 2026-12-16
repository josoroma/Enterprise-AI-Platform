import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'

import type { Locale } from '@/lib/i18n/types'
import {
  LIMITS,
  THRESHOLD_METRICS_TEXT,
} from '@/lib/labs/threshold-metrics/constants'
import type { Plan } from '@/lib/labs/threshold-metrics/types'
import { placePlot } from '@/lib/labs/threshold-metrics/utils'

type ThresholdMetricsLineProps = {
  locale: Locale
  plans: { narrow: Plan; wide: Plan }
  tenths: number
  threshold: string
  attachPlot: (plot: HTMLElement | null) => void
  onPlotClick: (event: MouseEvent) => void
  onLinePointerDown: (event: PointerEvent<HTMLElement>) => void
  onLineKeyDown: (event: KeyboardEvent) => void
}

/**
 * The line the reader holds, over the line in the drawing. It is HTML, so it
 * stays 44px wide when the drawing shrinks, and a finger that moves up or down
 * on it still scrolls the page. Only its two parts catch the pointer: the line
 * and the whole label on the axis. The drawing shows its focus ring.
 */
export const ThresholdMetricsLine = ({
  locale,
  plans,
  tenths,
  threshold,
  attachPlot,
  onPlotClick,
  onLinePointerDown,
  onLineKeyDown,
}: ThresholdMetricsLineProps) => (
  <div
    ref={attachPlot}
    style={{
      ...placePlot(plans.narrow, '--narrow'),
      ...placePlot(plans.wide, '--wide'),
    }}
    className='absolute top-(--narrow-top) left-(--narrow-left) h-(--narrow-height) w-(--narrow-width) cursor-pointer touch-manipulation @2xl:top-(--wide-top) @2xl:left-(--wide-left) @2xl:h-(--wide-height) @2xl:w-(--wide-width)'
    onClick={onPlotClick}
  >
    <div
      role='slider'
      tabIndex={0}
      aria-label={THRESHOLD_METRICS_TEXT.line[locale]}
      aria-valuemin={LIMITS.min}
      aria-valuemax={LIMITS.max}
      aria-valuenow={tenths}
      aria-valuetext={threshold}
      style={{ left: `${tenths * 10}%` }}
      className='pointer-events-none absolute h-full w-(--narrow-reach) -translate-x-1/2 cursor-ew-resize touch-pan-y outline-none @2xl:w-(--wide-reach)'
      onPointerDown={onLinePointerDown}
      onKeyDown={onLineKeyDown}
      onClick={(event) => event.stopPropagation()}
    >
      <span className='pointer-events-auto absolute inset-y-0 left-1/2 w-11 -translate-x-1/2' />
      <span className='pointer-events-auto absolute inset-x-0 top-(--narrow-axis) h-11 -translate-y-1/2 @2xl:top-(--wide-axis)' />
    </div>
  </div>
)
