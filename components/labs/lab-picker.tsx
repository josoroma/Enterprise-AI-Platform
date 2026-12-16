import { CheckIcon } from '@/components/ui/check-icon'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'

type LabPickerProps = {
  locale: Locale
  label: string
  /**
   * `isDone` adds a check, for a list of cases to solve one by one. Until then
   * it keeps the check's room, so solving one moves nothing.
   */
  options: readonly { id: string; text: string; isDone?: boolean }[]
  value: string | null
  onValueChange: (id: string) => void
}

/**
 * One choice among sentences too long for a segmented control. With large
 * browser text the sentence moves below its radio, to keep its words whole.
 */
export const LabPicker = ({
  locale,
  label,
  options,
  value,
  onValueChange,
}: LabPickerProps) => (
  <div className='@container grid grid-cols-[minmax(0,1fr)] gap-2'>
    <span aria-hidden className='text-sm font-medium'>
      {label}
    </span>
    <RadioGroup
      aria-label={label}
      value={value}
      onValueChange={(next) => {
        if (next !== null) onValueChange(next)
      }}
      className='grid grid-cols-[minmax(0,1fr)] gap-2 @xl:grid-cols-2'
    >
      {options.map(({ id, text, isDone }) => (
        <label
          key={id}
          className='flex min-h-12 cursor-pointer flex-wrap items-center gap-x-3 gap-y-1 rounded-2xl border px-4 py-2 leading-snug wrap-anywhere transition-colors hover:bg-accent has-data-checked:border-signal has-data-checked:bg-signal/8'
        >
          <Radio value={id} />
          <span className='min-w-0 flex-1 basis-28'>{text}</span>
          {isDone === undefined ? null : (
            <CheckIcon
              className={cn(
                'size-5 shrink-0 text-success',
                !isDone && 'invisible',
              )}
            />
          )}
          {isDone ? (
            <span className='sr-only'> ({LAB_TEXT.done[locale]})</span>
          ) : null}
        </label>
      ))}
    </RadioGroup>
  </div>
)
