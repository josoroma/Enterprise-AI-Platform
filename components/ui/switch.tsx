import { SwitchThumb, Switch as UiSwitch } from '@ui-sdk/react/switch'

type SwitchProps = {
  /** What the setting is. It reads the same on and off. */
  label: string
  checked: boolean
  disabled?: boolean
  onCheckedChange: (checked: boolean) => void
}

/**
 * The switch comes before its label, so both stay together in a wide lab. With
 * large browser text the label moves below it. The borders show the track and
 * the thumb in a contrast theme. The thumb's border is half its size in rem, so
 * it still fills it when the text grows.
 */
export const Switch = ({
  label,
  checked,
  disabled,
  onCheckedChange,
}: SwitchProps) => (
  <label className='flex min-h-11 max-w-md cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 text-sm leading-snug font-medium has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50'>
    <UiSwitch
      checked={checked}
      disabled={disabled}
      onCheckedChange={(next) => onCheckedChange(next)}
      className='flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full border-2 border-foreground/60 bg-background transition-colors data-checked:border-signal data-checked:bg-signal data-disabled:cursor-not-allowed'
    >
      <SwitchThumb className='ml-0.75 size-4.5 rounded-full border-[0.5625rem] border-foreground/60 bg-foreground/60 bg-clip-padding transition-transform duration-200 data-checked:translate-x-5 data-checked:border-background data-checked:bg-background' />
    </UiSwitch>
    <span className='min-w-0 flex-1 basis-36 text-balance'>{label}</span>
  </label>
)
