export {
  AlertDialog,
  AlertDialogClose,
  AlertDialogTrigger,
} from '@ui-sdk/react/alert-dialog'
import {
  AlertDialogBackdrop,
  AlertDialogContent as UiAlertDialogContent,
  AlertDialogDescription as UiAlertDialogDescription,
  AlertDialogTitle as UiAlertDialogTitle,
} from '@ui-sdk/react/alert-dialog'
import type { ComponentProps, ReactNode } from 'react'

type AlertDialogPartProps = { children: ReactNode }

type AlertDialogContentProps = AlertDialogPartProps &
  Pick<ComponentProps<typeof UiAlertDialogContent>, 'finalFocus'>

/** The question, centered over the dimmed page. */
export const AlertDialogContent = ({
  children,
  finalFocus,
}: AlertDialogContentProps) => (
  <>
    <AlertDialogBackdrop className='fixed inset-0 bg-foreground/30 transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0 dark:bg-background/70' />
    <UiAlertDialogContent
      finalFocus={finalFocus}
      className='fixed inset-0 m-auto grid h-fit max-h-[calc(100dvh-2rem)] w-[min(28rem,calc(100%-min(2rem,10vw)))] gap-3 overflow-y-auto rounded-3xl border bg-popover p-[min(1.5rem,7.5vw)] text-popover-foreground shadow-lg transition-[opacity,scale] duration-150 data-ending-style:scale-96 data-ending-style:opacity-0 data-starting-style:scale-96 data-starting-style:opacity-0'
    >
      {children}
    </UiAlertDialogContent>
  </>
)

export const AlertDialogTitle = ({ children }: AlertDialogPartProps) => (
  <UiAlertDialogTitle className='text-xl font-semibold text-balance'>
    {children}
  </UiAlertDialogTitle>
)

export const AlertDialogDescription = ({ children }: AlertDialogPartProps) => (
  <UiAlertDialogDescription className='leading-relaxed text-pretty'>
    {children}
  </UiAlertDialogDescription>
)
