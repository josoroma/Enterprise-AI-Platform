import { DriftMonitorPennant } from '@/components/labs/drift-monitor-pennant'
import type { Locale } from '@/lib/i18n/types'
import { DRIFT_MONITOR_TEXT } from '@/lib/labs/drift-monitor/constants'

/** What the marks mean, drawn as they look above. */
export const DriftMonitorKey = ({ locale }: { locale: Locale }) => (
  <ul className='flex flex-wrap justify-center gap-x-4 gap-y-1 px-2 text-sm'>
    <li className='flex items-center gap-1.5'>
      <svg aria-hidden viewBox='0 0 18 12' className='h-3 w-4.5'>
        <rect
          x={1}
          y={1}
          width={16}
          height={10}
          rx={3}
          className='fill-signal/20 stroke-signal/70'
        />
      </svg>
      {DRIFT_MONITOR_TEXT.keyBand[locale]}
    </li>
    <li className='flex items-center gap-1.5'>
      <svg aria-hidden viewBox='0 0 8 8' className='size-2'>
        <circle cx={4} cy={4} r={3.25} className='fill-foreground' />
      </svg>
      {DRIFT_MONITOR_TEXT.keyGood[locale]}
    </li>
    <li className='flex items-center gap-1.5'>
      <svg aria-hidden viewBox='0 0 8 8' className='size-2'>
        <circle
          cx={4}
          cy={4}
          r={3}
          className='fill-card stroke-destructive stroke-2'
        />
      </svg>
      {DRIFT_MONITOR_TEXT.keyBad[locale]}
    </li>
    <li className='flex items-center gap-1.5'>
      <DriftMonitorPennant />
      {DRIFT_MONITOR_TEXT.keyFlag[locale]}
    </li>
  </ul>
)
