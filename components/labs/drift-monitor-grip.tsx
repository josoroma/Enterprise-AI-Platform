import type { KeyboardEvent, PointerEvent } from 'react'

import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { ALERTS, DRIFT_MONITOR_TEXT } from '@/lib/labs/drift-monitor/constants'
import type { Frame } from '@/lib/labs/drift-monitor/types'

type DriftMonitorGripProps = {
  locale: Locale
  frame: Frame
  alert: { y: number; level: number }
  onKeyDown: (event: KeyboardEvent) => void
  onPointerDown: (event: PointerEvent<HTMLElement>, frame: Frame) => void
}

/**
 * The part of the alert line the reader holds. It is an HTML element over the
 * drawing, so it keeps its 44px when the drawing shrinks.
 */
export const DriftMonitorGrip = ({
  locale,
  frame,
  alert: { y, level },
  onKeyDown,
  onPointerDown,
}: DriftMonitorGripProps) => (
  <div
    role='slider'
    tabIndex={0}
    aria-orientation='vertical'
    aria-label={DRIFT_MONITOR_TEXT.line[locale]}
    aria-valuemin={ALERTS.min}
    aria-valuemax={ALERTS.max}
    aria-valuenow={level}
    aria-valuetext={fillText(DRIFT_MONITOR_TEXT.levelOf[locale], { level })}
    style={{
      left: `${(100 * frame.grip.x) / frame.width}%`,
      top: `${(100 * y) / frame.height}%`,
    }}
    className='absolute size-[44px] -translate-1/2 cursor-ns-resize touch-none rounded-full'
    onKeyDown={onKeyDown}
    onPointerDown={(event) => onPointerDown(event, frame)}
  />
)
