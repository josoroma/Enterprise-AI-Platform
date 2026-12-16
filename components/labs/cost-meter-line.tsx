import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'

import type { Locale } from '@/lib/i18n/types'
import { placePlot } from '@/lib/labs/cost-meter/chart'
import { COST_METER_TEXT, FRAMES } from '@/lib/labs/cost-meter/constants'

type CostMeterLineProps = {
  locale: Locale
  place: number
  max: number
  display: string
  attachPlot: (plot: HTMLElement | null) => void
  onPlotClick: (event: MouseEvent) => void
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onKeyDown: (event: KeyboardEvent) => void
}

/**
 * The line the reader holds, over the one in the drawing. It is HTML, so it
 * stays 44px wide when the drawing shrinks, and a finger that moves up or down
 * on it still scrolls the page. The drawing shows its focus ring.
 */
export const CostMeterLine = ({
  locale,
  place,
  max,
  display,
  attachPlot,
  onPlotClick,
  onPointerDown,
  onKeyDown,
}: CostMeterLineProps) => (
  <div
    ref={attachPlot}
    style={{
      ...placePlot(FRAMES.narrow, '--narrow'),
      ...placePlot(FRAMES.wide, '--wide'),
    }}
    className='absolute top-(--narrow-top) left-(--narrow-left) h-(--narrow-height) w-(--narrow-width) cursor-pointer touch-manipulation @[46rem]/lab:top-(--wide-top) @[46rem]/lab:left-(--wide-left) @[46rem]/lab:h-(--wide-height) @[46rem]/lab:w-(--wide-width)'
    onClick={onPlotClick}
  >
    <div
      role='slider'
      tabIndex={0}
      aria-label={COST_METER_TEXT.line[locale]}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={place}
      aria-valuetext={display}
      style={{ left: `${(100 * place) / max}%` }}
      className='absolute h-full w-11 -translate-x-1/2 cursor-ew-resize touch-pan-y outline-none'
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onClick={(event) => event.stopPropagation()}
    />
  </div>
)
