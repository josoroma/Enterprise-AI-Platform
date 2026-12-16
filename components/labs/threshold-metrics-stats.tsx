import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { THRESHOLD_METRICS_TEXT } from '@/lib/labs/threshold-metrics/constants'
import type { MetricView } from '@/lib/labs/threshold-metrics/types'

type ThresholdMetricsStatsProps = { locale: Locale; metrics: MetricView[] }

export const ThresholdMetricsStats = ({
  locale,
  metrics,
}: ThresholdMetricsStatsProps) => (
  <dl className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.5rem),1fr))] content-start gap-x-5 gap-y-4'>
    {metrics.map(({ id, value, detail, paper }) => (
      <div key={id} className='grid content-start'>
        <dt className='text-sm font-medium'>
          {THRESHOLD_METRICS_TEXT[id][locale]}
        </dt>
        <dd className='font-mono text-2xl font-medium tabular-nums'>{value}</dd>
        <dd className='text-sm leading-snug text-balance text-muted-foreground tabular-nums'>
          {detail}
        </dd>
        {/* After the fraction, because the fraction is the model's. */}
        {paper === null ? null : (
          <dd className='pt-0.5 text-sm font-medium tabular-nums'>
            {fillText(THRESHOLD_METRICS_TEXT.paperValue[locale], {
              value: paper,
            })}
          </dd>
        )}
      </div>
    ))}
  </dl>
)
