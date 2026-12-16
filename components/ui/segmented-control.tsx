import {
  SegmentedControlIndicator,
  SegmentedControlItem,
  SegmentedControl as UiSegmentedControl,
} from '@ui-sdk/react/segmented-control'

import { cn } from '@/lib/design/cn'

type SegmentedControlProps<Value extends string> = {
  label: string
  value: Value
  options: { value: Value; label: string }[]
  /** One row as wide as a phone, where what is around it says what it does. */
  isBar?: boolean
  onValueChange: (value: Value) => void
}

/** The indicator's transparent border marks the choice in a contrast theme. */
export const SegmentedControl = <Value extends string>({
  label,
  value,
  options,
  isBar = false,
  onValueChange,
}: SegmentedControlProps<Value>) => (
  <div className={cn('grid gap-2', !isBar && 'justify-items-start')}>
    {isBar ? null : (
      <span aria-hidden className='text-sm font-medium'>
        {label}
      </span>
    )}
    <UiSegmentedControl
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        const option = options.find((item) => item.value === next)
        if (option) onValueChange(option.value)
      }}
      className={cn(
        'relative isolate max-w-full flex-wrap gap-2 rounded-3xl bg-secondary p-1',
        isBar ? 'flex sm:w-fit' : 'inline-flex',
      )}
    >
      <SegmentedControlIndicator className='absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) -z-1 h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-full border-2 border-transparent bg-background shadow-sm transition-[top,left,width,height] duration-200 not-data-visible:opacity-0' />
      {options.map((option) => (
        <SegmentedControlItem
          key={option.value}
          value={option.value}
          className={cn(
            'min-h-11 min-w-11 cursor-pointer rounded-full text-sm font-medium text-secondary-foreground data-checked:ring-1 data-checked:ring-foreground/60',
            isBar ? 'grow px-1 sm:px-4' : 'px-[min(1rem,5vw)]',
          )}
        >
          {option.label}
        </SegmentedControlItem>
      ))}
    </UiSegmentedControl>
  </div>
)
