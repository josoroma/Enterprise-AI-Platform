import {
  CheckboxIndicator,
  Checkbox as UiCheckbox,
} from '@ui-sdk/react/checkbox'

import { CheckIcon } from '@/components/ui/check-icon'

type CheckboxProps = {
  checked: boolean
  disabled?: boolean
  onCheckedChange: (checked: boolean) => void
}

export const Checkbox = ({
  checked,
  disabled,
  onCheckedChange,
}: CheckboxProps) => (
  <UiCheckbox
    checked={checked}
    disabled={disabled}
    onCheckedChange={(next) => onCheckedChange(next === true)}
    className='grid size-5 shrink-0 cursor-pointer place-items-center rounded-md border-2 border-foreground/60 bg-background data-checked:border-signal data-checked:bg-signal data-disabled:cursor-default'
  >
    <CheckboxIndicator className='text-background'>
      <CheckIcon className='size-3.5' />
    </CheckboxIndicator>
  </UiCheckbox>
)
