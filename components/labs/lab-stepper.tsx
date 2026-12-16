import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { Slider } from '@/components/ui/slider'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'

type LabStepperProps = {
  locale: Locale
  label: string
  /** The step in words: "3 of 15". */
  display: string
  step: number
  min?: number
  max: number
  /** What the buttons do, when "Previous step" does not say it. */
  back?: string
  forward?: string
  onStepChange: (step: number) => void
}

/** Moves through a process one step at a time, or anywhere with the slider. */
export const LabStepper = ({
  locale,
  label,
  display,
  step,
  min = 0,
  max,
  back = LAB_TEXT.back[locale],
  forward = LAB_TEXT.forward[locale],
  onStepChange,
}: LabStepperProps) => (
  // With large browser text the buttons move below the slider. At the normal
  // size they stay beside it down to 360px.
  <div className='flex flex-wrap items-end gap-x-4 gap-y-2'>
    <div className='min-w-0 flex-1 basis-36'>
      <Slider
        label={label}
        display={display}
        value={step}
        min={min}
        max={max}
        locale={locale}
        onValueChange={onStepChange}
      />
    </div>
    <div className='ml-auto flex gap-4'>
      <Button
        variant='outline'
        size='icon'
        aria-label={back}
        disabled={step <= min}
        focusableWhenDisabled
        onClick={() => onStepChange(step - 1)}
      >
        <ArrowLeftIcon className='size-5' />
      </Button>
      <Button
        variant='outline'
        size='icon'
        aria-label={forward}
        disabled={step >= max}
        focusableWhenDisabled
        onClick={() => onStepChange(step + 1)}
      >
        <ArrowRightIcon className='size-5' />
      </Button>
    </div>
  </div>
)
