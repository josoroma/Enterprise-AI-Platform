import { ThresholdMetricsBar } from '@/components/labs/threshold-metrics-bar'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { THRESHOLD_METRICS_TEXT } from '@/lib/labs/threshold-metrics/constants'
import type { CostView } from '@/lib/labs/threshold-metrics/types'

type ThresholdMetricsCostProps = { locale: Locale; cost: CostView }

export const ThresholdMetricsCost = ({
  locale,
  cost: { total, alerts, perMiss, missed, parts, paper },
}: ThresholdMetricsCostProps) => (
  <div className='grid content-start gap-3'>
    <div>
      <p className='text-sm font-medium'>
        {THRESHOLD_METRICS_TEXT.cost[locale]}
      </p>
      <p className='text-2xl font-semibold tabular-nums'>{total}</p>
    </div>
    <ThresholdMetricsBar alerts={alerts} perMiss={perMiss} missed={missed} />
    <dl className='grid gap-1.5 text-sm'>
      {parts.map(({ id, name, sum }) => (
        <div key={id} className='flex flex-wrap items-baseline gap-x-2'>
          <dt>
            <span
              aria-hidden
              className={cn(
                'mr-2 inline-block size-3 rounded-[3px] align-[-0.1em] outline-1 outline-transparent',
                id === 'alerts'
                  ? 'bg-signal'
                  : 'bg-destructive forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
              )}
            />
            {name}
          </dt>
          <dd className='ml-auto text-right tabular-nums @max-[18rem]:w-full'>
            {sum}
          </dd>
        </div>
      ))}
    </dl>
    {paper ? (
      <div className='grid gap-2 border-t pt-3'>
        <div className='flex flex-wrap items-baseline justify-between gap-x-4 text-sm'>
          <p className='font-medium'>
            {THRESHOLD_METRICS_TEXT.paperCost[locale]}
          </p>
          <p className='ml-auto text-right tabular-nums'>{paper.sum}</p>
        </div>
        <ThresholdMetricsBar
          alerts={0}
          perMiss={perMiss}
          missed={paper.missed}
        />
      </div>
    ) : null}
  </div>
)
