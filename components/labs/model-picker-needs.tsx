import type { RefObject } from 'react'

import { Checkbox } from '@/components/ui/checkbox'
import { Slider } from '@/components/ui/slider'
import type { Locale } from '@/lib/i18n/types'
import {
  MAX_QUALITY,
  MODEL_PICKER_TEXT,
} from '@/lib/labs/model-picker/constants'
import type { PickerView, Switchable } from '@/lib/labs/model-picker/types'

type ModelPickerNeedsProps = Pick<PickerView, 'needs' | 'quality'> & {
  locale: Locale
  promptRef: RefObject<HTMLParagraphElement | null>
  onNeedToggle: (need: Switchable) => void
  onQualityChange: (quality: number) => void
}

/** What the reader asks for. The lab never fills in what the job says. */
export const ModelPickerNeeds = ({
  locale,
  promptRef,
  needs,
  quality,
  onNeedToggle,
  onQualityChange,
}: ModelPickerNeedsProps) => (
  <div
    role='group'
    aria-label={MODEL_PICKER_TEXT.needs[locale]}
    className='@container grid grid-cols-[minmax(0,1fr)] gap-3'
  >
    <p ref={promptRef} tabIndex={-1} className='rounded-md font-medium'>
      {MODEL_PICKER_TEXT.needs[locale]}
    </p>
    <div className='grid grid-cols-[repeat(auto-fit,minmax(max(8.25rem,40%),1fr))] gap-2 @lg:flex @lg:flex-wrap'>
      {needs.map(({ id, need, label, isOn }) => (
        <label
          key={id}
          className='flex min-h-12 cursor-pointer items-center gap-2 rounded-2xl border border-input px-2.5 py-1.5 text-sm leading-snug font-medium transition-colors hover:bg-accent has-data-checked:border-signal has-data-checked:bg-signal/8 @lg:min-h-11 @lg:gap-2.5 @lg:rounded-full @lg:pr-4 @lg:pl-3'
        >
          <Checkbox checked={isOn} onCheckedChange={() => onNeedToggle(need)} />
          {label}
        </label>
      ))}
    </div>
    <Slider
      label={MODEL_PICKER_TEXT.minimum[locale]}
      display={quality.display}
      value={quality.value}
      min={0}
      max={MAX_QUALITY}
      locale={locale}
      onValueChange={onQualityChange}
    />
  </div>
)
