import { DriftMonitorPennant } from '@/components/labs/drift-monitor-pennant'
import { CheckIcon } from '@/components/ui/check-icon'
import type { Locale } from '@/lib/i18n/types'
import { DRIFT_MONITOR_TEXT } from '@/lib/labs/drift-monitor/constants'
import type { DriftTotal } from '@/lib/labs/drift-monitor/types'

type DriftMonitorTotalsProps = { locale: Locale; totals: DriftTotal[] }

/**
 * The seasons the reader has seen to the end, to compare them. Where the long
 * heading does not fit, as with large browser text, the flag stands for it.
 */
export const DriftMonitorTotals = ({
  locale,
  totals,
}: DriftMonitorTotalsProps) => (
  <div className='@container'>
    <table className='w-full max-w-lg text-sm leading-snug'>
      <caption className='pb-2 text-left font-medium'>
        {DRIFT_MONITOR_TEXT.totals[locale]}
      </caption>
      <thead>
        <tr className='border-b text-muted-foreground'>
          <th
            scope='col'
            className='py-1.5 pr-[min(0.5rem,2vw)] text-left font-normal'
          >
            {DRIFT_MONITOR_TEXT.totalsPolicy[locale]}
          </th>
          <th
            scope='col'
            className='px-[min(0.5rem,2vw)] py-1.5 text-right font-normal'
          >
            <DriftMonitorPennant className='@[17rem]:hidden' />
            <span className='sr-only @[17rem]:not-sr-only'>
              {DRIFT_MONITOR_TEXT.totalsRetrained[locale]}
            </span>
          </th>
          <th
            scope='col'
            className='py-1.5 pl-[min(0.5rem,2vw)] text-right font-normal'
          >
            {DRIFT_MONITOR_TEXT.totalsGood[locale]}
          </th>
        </tr>
      </thead>
      <tbody>
        {totals.map(({ id, label, retrainings, total, meetsGoal }) => (
          <tr key={id} className='border-b last:border-b-0'>
            <th
              scope='row'
              className='py-2 pr-[min(0.5rem,2vw)] text-left font-medium'
            >
              {label}
            </th>
            <td className='px-[min(0.5rem,2vw)] py-2 text-right font-mono tabular-nums'>
              {retrainings}
            </td>
            <td className='py-2 pl-[min(0.5rem,2vw)] text-right font-mono tabular-nums'>
              {meetsGoal ? (
                <>
                  <CheckIcon className='mr-1 inline-block size-4 align-[-0.2em] text-success' />
                  <span className='sr-only'>
                    {DRIFT_MONITOR_TEXT.totalsMet[locale]}:{' '}
                  </span>
                </>
              ) : null}
              {total}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
)
