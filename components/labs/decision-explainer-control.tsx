import type { PointerEvent } from 'react'

import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import type { ControlView } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerControlProps = {
  control: ControlView
  locale: Locale
  onFactChange: (id: string, value: number | boolean) => void
  onDragStart: (event: PointerEvent) => void
  onDragEnd: () => void
}

/** A fact the person can change, with its note once the reasons are open. */
export const DecisionExplainerControl = ({
  control,
  locale,
  onFactChange,
  onDragStart,
  onDragEnd,
}: DecisionExplainerControlProps) => (
  // Beside a slider, the label of a switch goes up to the line of the other.
  <div className={cn(control.kind === 'yes-no' && '@xl:-mt-2.5')}>
    {control.kind === 'number' ? (
      <div
        onPointerDownCapture={onDragStart}
        onPointerUpCapture={onDragEnd}
        onPointerCancelCapture={onDragEnd}
        onLostPointerCaptureCapture={onDragEnd}
        onKeyDownCapture={onDragEnd}
      >
        <Slider
          label={control.label}
          display={control.display}
          value={control.value}
          min={control.min}
          max={control.max}
          locale={locale}
          onValueChange={(value) => onFactChange(control.id, value)}
        />
      </div>
    ) : (
      <Switch
        label={control.label}
        checked={control.isOn}
        onCheckedChange={(isOn) => onFactChange(control.id, isOn)}
      />
    )}
    {control.note ? (
      <p className='max-w-[60ch] text-sm leading-relaxed text-pretty text-muted-foreground'>
        {control.note}
      </p>
    ) : null}
  </div>
)
