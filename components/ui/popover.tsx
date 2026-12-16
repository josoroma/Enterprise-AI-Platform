export {
  Popover,
  PopoverClose,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from '@ui-sdk/react/popover'
import { PopoverContent as UiPopoverContent } from '@ui-sdk/react/popover'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/design/cn'

type PopoverContentProps = Omit<
  ComponentProps<typeof UiPopoverContent>,
  'className'
> & { className?: string }

export const PopoverContent = ({
  className,
  ...props
}: PopoverContentProps) => (
  <UiPopoverContent
    collisionPadding={16}
    sideOffset={8}
    className={cn(
      'max-h-(--available-height) w-72 max-w-[calc(100vw-2rem)] origin-(--transform-origin) overflow-y-auto rounded-2xl border bg-popover p-4 text-left text-sm leading-relaxed text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 data-ending-style:scale-96 data-ending-style:opacity-0 data-starting-style:scale-96 data-starting-style:opacity-0',
      className,
    )}
    {...props}
  />
)
