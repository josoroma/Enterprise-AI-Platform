export { RadioGroup } from '@ui-sdk/react/radio'
import { RadioIndicator, Radio as UiRadio } from '@ui-sdk/react/radio'

type RadioProps = { value: string; disabled?: boolean }

/** A contrast theme drops backgrounds, so the dot is also a border. */
export const Radio = ({ value, disabled }: RadioProps) => (
  <UiRadio
    value={value}
    disabled={disabled}
    className='grid size-5 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-foreground/60 bg-background data-checked:border-signal data-disabled:cursor-default'
  >
    <RadioIndicator className='size-2.5 rounded-full border-5 border-transparent bg-signal' />
  </UiRadio>
)
