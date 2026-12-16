import type { RefObject } from 'react'

import { ErrorReportEdge } from '@/components/labs/error-report-edge'
import { ErrorReportFalse } from '@/components/labs/error-report-false'
import { ErrorReportField } from '@/components/labs/error-report-field'
import { ErrorReportMark } from '@/components/labs/error-report-mark'
import { Switch } from '@/components/ui/switch'
import type { SheetView } from '@/lib/labs/error-report/types'

type ErrorReportSheetProps = SheetView & {
  headRef: RefObject<HTMLParagraphElement | null>
  onFlagChange: (isOn: boolean) => void
  onFieldChange: (id: string, value: string) => void
  onTextChange: (id: string, isOn: boolean) => void
}

/** The result, as a paper that comes out of the tool. The reader writes it. */
export const ErrorReportSheet = ({
  kind,
  sender,
  flag,
  fields,
  plain,
  headRef,
  onFlagChange,
  onFieldChange,
  onTextChange,
}: ErrorReportSheetProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)]'>
    <div className='rounded-2xl border border-foreground/25 bg-secondary px-4 pt-2.5 pb-2 text-secondary-foreground'>
      <p
        ref={headRef}
        tabIndex={-1}
        className='flex flex-wrap items-baseline gap-x-2 rounded-sm text-sm'
      >
        {kind} <span className='font-mono font-medium'>{sender}</span>
      </p>
      {/* The slot the paper comes out of. */}
      <div className='mt-2 h-1.5 rounded-full border border-transparent bg-foreground/70' />
    </div>
    <div className='mx-3 -mt-1.5 grid grid-cols-[minmax(0,1fr)] gap-3.5 border-x border-foreground/25 bg-background px-3 pt-3 pb-2'>
      <div className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-2'>
        <div className='font-mono'>
          <Switch
            label={flag.label}
            checked={flag.isOn}
            onCheckedChange={onFlagChange}
          />
        </div>
        <span className='self-center'>
          <ErrorReportMark mark={flag.mark} />
        </span>
        <p className='col-span-2 -mt-0.5 text-sm leading-snug text-pretty'>
          {flag.says}
          {flag.mark?.isTrue === false ? '. ' : null}
          <ErrorReportFalse mark={flag.mark} />
        </p>
      </div>
      {plain === null ? null : (
        <p className='animate-reveal font-mono text-sm wrap-anywhere'>
          {plain}
        </p>
      )}
      {fields.map((field) => (
        <ErrorReportField
          key={field.id}
          field={field}
          onValueChange={(value) => onFieldChange(field.id, value)}
          onTextChange={(isOn) => onTextChange(field.id, isOn)}
        />
      ))}
    </div>
    <ErrorReportEdge />
  </div>
)
