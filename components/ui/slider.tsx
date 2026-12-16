'use client'

import {
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  Slider as UiSlider,
} from '@ui-sdk/react/slider'

import { useRangeValue } from '@/hooks/use-range-value'
import type { Locale } from '@/lib/i18n/types'

type SliderProps = {
  label: string
  /** The current value in words, shown beside the label. */
  display: string
  value: number
  min: number
  max: number
  /** How far one arrow key moves. */
  step?: number
  locale: Locale
  onValueChange: (value: number) => void
}

/** The transparent outline shows the track in a contrast theme. */
export const Slider = ({
  label,
  display,
  value,
  min,
  max,
  step = 1,
  locale,
  onValueChange,
}: SliderProps) => {
  const ref = useRangeValue()
  return (
    <div ref={ref} className='grid gap-1'>
      <div className='flex flex-wrap items-baseline justify-between gap-x-4 text-sm'>
        <span className='font-medium'>{label}</span>
        <span className='font-mono tabular-nums'>{display}</span>
      </div>
      <UiSlider
        value={value}
        min={min}
        max={max}
        step={step}
        locale={locale}
        format={() => display}
        onValueChange={(next) => onValueChange(next)}
      >
        <SliderControl className='flex h-11 cursor-pointer touch-none items-center'>
          <SliderTrack className='relative mx-3 h-1.5 w-full rounded-full bg-foreground/15 outline-1 outline-transparent'>
            <SliderIndicator className='h-full rounded-full bg-signal' />
            <SliderThumb
              aria-label={label}
              className='size-6 rounded-full border-2 border-signal bg-background shadow-sm has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-signal'
            />
          </SliderTrack>
        </SliderControl>
      </UiSlider>
    </div>
  )
}
