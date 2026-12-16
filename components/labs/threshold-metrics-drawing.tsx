import type { ComponentProps } from 'react'

import { ThresholdMetricsChart } from '@/components/labs/threshold-metrics-chart'
import { ThresholdMetricsLine } from '@/components/labs/threshold-metrics-line'

type ThresholdMetricsDrawingProps = {
  picture: string
  chart: Omit<
    ComponentProps<typeof ThresholdMetricsChart>,
    'plan' | 'className'
  >
  line: ComponentProps<typeof ThresholdMetricsLine>
}

export const ThresholdMetricsDrawing = ({
  picture,
  chart,
  line,
}: ThresholdMetricsDrawingProps) => (
  <div className='group/drawing relative mx-auto max-w-sm @2xl:max-w-none'>
    {/* CSS picks the layout, so the static page is right before any script. */}
    <div role='img' aria-label={picture}>
      <ThresholdMetricsChart
        {...chart}
        plan={line.plans.narrow}
        className='block @2xl:hidden'
      />
      <ThresholdMetricsChart
        {...chart}
        plan={line.plans.wide}
        className='hidden @2xl:block'
      />
    </div>
    <ThresholdMetricsLine {...line} />
  </div>
)
