import type { KeyboardEvent, PointerEvent } from 'react'

import { DriftMonitorBox } from '@/components/labs/drift-monitor-box'
import { DriftMonitorGrip } from '@/components/labs/drift-monitor-grip'
import { DriftMonitorPlot } from '@/components/labs/drift-monitor-plot'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import type {
  DriftCaptions,
  DriftPicture,
  Frame,
} from '@/lib/labs/drift-monitor/types'

type DriftMonitorCanvasProps = {
  locale: Locale
  picture: DriftPicture
  captions: DriftCaptions
  description: string
  className: string
  onGripKeyDown: (event: KeyboardEvent) => void
  onGripPointerDown: (event: PointerEvent<HTMLElement>, frame: Frame) => void
}

/** The season on top, and hanging from its axis the box that opens one week. */
export const DriftMonitorCanvas = ({
  locale,
  picture,
  captions,
  description,
  className,
  onGripKeyDown,
  onGripPointerDown,
}: DriftMonitorCanvasProps) => {
  const { frame, alert } = picture
  return (
    <div className={cn('relative', className)}>
      <svg
        role='img'
        aria-label={description}
        viewBox={`0 0 ${frame.width} ${frame.height}`}
        className='block h-auto w-full select-none'
      >
        <DriftMonitorPlot picture={picture} captions={captions} />
        <DriftMonitorBox picture={picture} captions={captions} />
      </svg>
      {alert ? (
        <DriftMonitorGrip
          locale={locale}
          frame={frame}
          alert={alert}
          onKeyDown={onGripKeyDown}
          onPointerDown={onGripPointerDown}
        />
      ) : null}
    </div>
  )
}
