import { Toggle as UiToggle } from '@ui-sdk/react/toggle'
import type { ReactNode } from 'react'

type ToggleProps = {
  pressed: boolean
  /** An icon and a label that reads the same pressed or not. */
  children: ReactNode
  onPressedChange: (pressed: boolean) => void
}

/** A button that stays on. Its icon fills in while it is, for any color. */
export const Toggle = ({ pressed, children, onPressedChange }: ToggleProps) => (
  <UiToggle
    pressed={pressed}
    onPressedChange={(next) => onPressedChange(next)}
    className='inline-flex min-h-11 max-w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-input bg-background px-5 py-2 text-sm font-medium transition-colors select-none hover:bg-accent data-pressed:border-signal data-pressed:bg-signal/8 [&_svg]:size-5 data-pressed:[&_svg]:fill-current'
  >
    {children}
  </UiToggle>
)
