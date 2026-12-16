'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { ThresholdMetricsCost } from '@/components/labs/threshold-metrics-cost'
import { ThresholdMetricsDrawing } from '@/components/labs/threshold-metrics-drawing'
import { ThresholdMetricsStats } from '@/components/labs/threshold-metrics-stats'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { useThresholdMetricsLab } from '@/hooks/use-threshold-metrics-lab'
import {
  LIMITS,
  THRESHOLD_METRICS_TEXT,
} from '@/lib/labs/threshold-metrics/constants'
import type { LabProps } from '@/lib/labs/types'

export const ThresholdMetricsLab = ({
  spec,
  locale,
}: LabProps<'threshold-metrics'>) => {
  const { chart, line, picture, cost, metrics, reading, goal, ...lab } =
    useThresholdMetricsLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={THRESHOLD_METRICS_TEXT.title[locale]}
      task={THRESHOLD_METRICS_TEXT.task[locale]}
      reading={reading}
      simulated={THRESHOLD_METRICS_TEXT.simulated[locale]}
      controls={
        <LabGoal
          locale={locale}
          reached={lab.isSolved}
          text={goal}
          hint={THRESHOLD_METRICS_TEXT.goalHint[locale]}
          onGuess={lab.onGuess}
        />
      }
    >
      {/* The controls follow the drawing, so a phone shows what they change
          without scrolling. What grows with the switch is below it. */}
      <div className='@container'>
        <ThresholdMetricsDrawing picture={picture} chart={chart} line={line} />
        <div className='grid gap-6 px-2 pt-3 sm:px-0'>
          <p className='text-sm leading-relaxed text-pretty text-muted-foreground'>
            {THRESHOLD_METRICS_TEXT.hint[locale]}
          </p>
          <div className='grid items-end gap-x-12 gap-y-2 @xl:grid-cols-2'>
            <Slider
              label={THRESHOLD_METRICS_TEXT.threshold[locale]}
              display={chart.threshold}
              value={chart.tenths}
              min={LIMITS.min}
              max={LIMITS.max}
              locale={locale}
              onValueChange={lab.onThresholdChange}
            />
            <div
              role='group'
              aria-labelledby={lab.compareId}
              className='grid gap-1 text-balance'
            >
              <p id={lab.compareId} className='text-sm font-medium'>
                {THRESHOLD_METRICS_TEXT.compare[locale]}
              </p>
              <Switch
                label={spec.words.paper[locale]}
                checked={lab.isPaper}
                onCheckedChange={lab.onPaperChange}
              />
            </div>
          </div>
          <div className='grid gap-x-12 gap-y-6 @xl:grid-cols-2'>
            <ThresholdMetricsCost locale={locale} cost={cost} />
            <ThresholdMetricsStats locale={locale} metrics={metrics} />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
