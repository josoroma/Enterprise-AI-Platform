export {
  Drawer,
  DrawerClose,
  DrawerTitle,
  DrawerTrigger,
} from '@ui-sdk/react/drawer'
import {
  DrawerBackdrop,
  DrawerContent as UiDrawerContent,
} from '@ui-sdk/react/drawer'
import type { ComponentProps } from 'react'

import { cn } from '@/lib/design/cn'

type DrawerContentProps = Omit<
  ComponentProps<typeof UiDrawerContent>,
  'className'
> & { className?: string }

/** The panel and the dimmed page behind it. */
export const DrawerContent = ({ className, ...props }: DrawerContentProps) => (
  <>
    <DrawerBackdrop className='fixed inset-0 bg-foreground/30 dark:bg-background/70' />
    <UiDrawerContent
      className={cn(
        'flex h-full w-80 max-w-[85vw] flex-col border-r bg-background text-foreground shadow-xl',
        className,
      )}
      {...props}
    />
  </>
)
