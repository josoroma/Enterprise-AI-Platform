import type { KeyboardEvent, PointerEvent } from 'react'

import { DriftMonitorCanvas } from '@/components/labs/drift-monitor-canvas'
import type { Locale } from '@/lib/i18n/types'
import type {
  DriftCaptions,
  DriftPicture,
  Frame,
} from '@/lib/labs/drift-monitor/types'

type DriftMonitorDrawingProps = {
  locale: Locale
  narrow: DriftPicture
  wide: DriftPicture
  captions: DriftCaptions
  description: string
  onGripKeyDown: (event: KeyboardEvent) => void
  onGripPointerDown: (event: PointerEvent<HTMLElement>, frame: Frame) => void
}

/**
 * CSS picks the layout, so the static page is right before any script runs. The
 * text grows as the narrow drawing shrinks, to stay at 12px or more.
 */
export const DriftMonitorDrawing = ({
  narrow,
  wide,
  ...shared
}: DriftMonitorDrawingProps) => (
  <div className='@container'>
    <DriftMonitorCanvas
      {...shared}
      picture={narrow}
      className='mx-auto max-w-md text-[15px] @[19rem]:text-[12.5px] @sm:text-[11px] @2xl:hidden'
    />
    <DriftMonitorCanvas
      {...shared}
      picture={wide}
      className='hidden text-[12px] @2xl:block'
    />
  </div>
)
