import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  ALERTS,
  DRIFT_MONITOR_TEXT,
  EVERY,
} from '@/lib/labs/drift-monitor/constants'
import type { Policy } from '@/lib/labs/drift-monitor/types'

type DriftMonitorPolicyProps = {
  locale: Locale
  kind: Policy['kind']
  weeksApart: number
  level: number
  onKindChange: (kind: Policy['kind']) => void
  onWeeksApartChange: (weeks: number) => void
  onLevelChange: (level: number) => void
}

/** When to train again. As bars, the choices stay in one row on a phone. */
export const DriftMonitorPolicy = ({
  locale,
  kind,
  weeksApart,
  level,
  onKindChange,
  onWeeksApartChange,
  onLevelChange,
}: DriftMonitorPolicyProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
    <div className='grid gap-2'>
      <span aria-hidden className='text-sm font-medium'>
        {DRIFT_MONITOR_TEXT.policy[locale]}
      </span>
      <SegmentedControl
        isBar
        label={DRIFT_MONITOR_TEXT.policy[locale]}
        value={kind}
        options={[
          { value: 'never', label: DRIFT_MONITOR_TEXT.never[locale] },
          { value: 'every', label: DRIFT_MONITOR_TEXT.every[locale] },
          { value: 'alert', label: DRIFT_MONITOR_TEXT.onAlert[locale] },
        ]}
        onValueChange={onKindChange}
      />
    </div>
    {kind === 'every' ? (
      <SegmentedControl
        label={DRIFT_MONITOR_TEXT.weeksApart[locale]}
        value={String(weeksApart)}
        options={EVERY.map((weeks) => ({
          value: String(weeks),
          label: String(weeks),
        }))}
        onValueChange={(weeks) => onWeeksApartChange(Number(weeks))}
      />
    ) : null}
    {kind === 'alert' ? (
      <div className='max-w-md'>
        <Slider
          label={DRIFT_MONITOR_TEXT.level[locale]}
          display={fillText(DRIFT_MONITOR_TEXT.levelOf[locale], { level })}
          value={level}
          min={ALERTS.min}
          max={ALERTS.max}
          locale={locale}
          onValueChange={onLevelChange}
        />
      </div>
    ) : null}
  </div>
)
