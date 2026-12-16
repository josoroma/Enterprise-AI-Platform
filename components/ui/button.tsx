import { Button as UiButton } from '@ui-sdk/react/button'
import type { ComponentProps } from 'react'

import { BUTTON_SIZES, BUTTON_VARIANTS } from '@/lib/design/styles'
import { cn } from '@/lib/design/cn'

type ButtonProps = Omit<ComponentProps<typeof UiButton>, 'className'> & {
  className?: string
  variant?: keyof typeof BUTTON_VARIANTS
  size?: keyof typeof BUTTON_SIZES
}

/**
 * A disabled button that keeps focus fades less, or its focus ring would fade
 * with it. `touch-manipulation` keeps quick taps from zooming the page.
 */
export const Button = ({
  className,
  variant = 'primary',
  size = 'md',
  ...props
}: ButtonProps) => (
  <UiButton
    className={cn(
      'inline-flex max-w-full shrink-0 cursor-pointer touch-manipulation items-center justify-center gap-2 rounded-full text-center font-medium transition-colors select-none data-disabled:cursor-not-allowed data-disabled:opacity-50 data-disabled:focus-visible:opacity-75',
      BUTTON_VARIANTS[variant],
      BUTTON_SIZES[size],
      className,
    )}
    {...props}
  />
)
