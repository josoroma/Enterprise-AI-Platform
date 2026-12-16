import { LabPicker } from '@/components/labs/lab-picker'
import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'

type CaseStepperProps = {
  locale: Locale
  label: string
  cases: readonly { id: string; text: string; isDone?: boolean }[]
  value: string
  onValueChange: (id: string) => void
}

/**
 * Cases to solve one by one. A phone shows only the current one, so the
 * answers and the drawing stay on the same screen. Wider labs list them all.
 */
export const CaseStepper = ({
  locale,
  label,
  cases,
  value,
  onValueChange,
}: CaseStepperProps) => {
  const at = Math.max(
    cases.findIndex(({ id }) => id === value),
    0,
  )
  const current = cases[at]
  const previous = cases[at - 1]
  const next = cases[at + 1]
  return (
    <div className='@container'>
      <div
        role='group'
        aria-label={label}
        className='grid grid-cols-[minmax(0,1fr)] gap-2 @xl:hidden'
      >
        {/* With large browser text the buttons move below the count. */}
        <div className='flex flex-wrap items-center gap-x-4 gap-y-2'>
          <p className='min-w-0 flex-1 basis-28 text-sm text-muted-foreground'>
            {fillText(LAB_TEXT.caseOf[locale], {
              at: at + 1,
              total: cases.length,
              done: cases.filter(({ isDone }) => isDone).length,
            })}
          </p>
          <div className='ml-auto flex gap-4'>
            <Button
              variant='outline'
              size='icon'
              aria-label={LAB_TEXT.previousCase[locale]}
              disabled={!previous}
              focusableWhenDisabled
              onClick={() => {
                if (previous) onValueChange(previous.id)
              }}
            >
              <ArrowLeftIcon className='size-5' />
            </Button>
            <Button
              variant='outline'
              size='icon'
              aria-label={LAB_TEXT.nextCase[locale]}
              disabled={!next}
              focusableWhenDisabled
              onClick={() => {
                if (next) onValueChange(next.id)
              }}
            >
              <ArrowRightIcon className='size-5' />
            </Button>
          </div>
        </div>
        {/* In normal weight: the question below it is the one that stands out. */}
        <p
          aria-live='polite'
          className='flex items-start gap-2 leading-relaxed'
        >
          <span className='min-w-0 flex-1'>{current?.text}</span>
          <CheckIcon
            className={cn(
              'size-5 shrink-0 text-success',
              !current?.isDone && 'invisible',
            )}
          />
          {current?.isDone ? (
            <span className='sr-only'> ({LAB_TEXT.done[locale]})</span>
          ) : null}
        </p>
      </div>
      <div className='hidden @xl:block'>
        <LabPicker
          locale={locale}
          label={label}
          options={cases}
          value={value}
          onValueChange={onValueChange}
        />
      </div>
    </div>
  )
}
