import { ErrorReportFalse } from '@/components/labs/error-report-false'
import { ErrorReportMark } from '@/components/labs/error-report-mark'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/design/cn'
import { OFF } from '@/lib/labs/constants'
import type { FieldView } from '@/lib/labs/error-report/types'

type ErrorReportFieldProps = {
  field: FieldView
  onValueChange: (value: string) => void
  onTextChange: (isOn: boolean) => void
}

/**
 * One field of the result. Until it has a value, it shows the question that
 * stays without an answer.
 */
export const ErrorReportField = ({
  field: { name, kind, value, options, asks, says, without, mark },
  onValueChange,
  onTextChange,
}: ErrorReportFieldProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)_auto] gap-x-2 gap-y-1'>
    {kind === 'text' ? (
      <div className='font-mono'>
        <Switch
          label={name}
          checked={value !== OFF}
          onCheckedChange={onTextChange}
        />
      </div>
    ) : (
      <p aria-hidden className='font-mono text-sm font-medium'>
        {name}
      </p>
    )}
    <span
      className={cn(
        'flex items-center gap-1',
        kind === 'text' && 'self-center',
      )}
    >
      <ErrorReportFalse mark={mark} />
      <ErrorReportMark mark={mark} />
    </span>
    <p
      className={cn(
        'col-span-2 text-sm leading-snug text-pretty',
        kind === 'text' && '-mt-1.5',
        says === null && 'text-muted-foreground',
      )}
    >
      {says === null && without ? (
        <span className='block font-mono text-foreground'>{without}</span>
      ) : null}
      {says ?? asks}
    </p>
    {kind === 'choice' ? (
      <div className='col-span-2 mt-1'>
        <SegmentedControl
          isBar
          label={name}
          value={value}
          options={options}
          onValueChange={onValueChange}
        />
      </div>
    ) : null}
  </div>
)
