import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import type { FilterControl } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterControlProps = {
  control: FilterControl
  onLevelChange: (filter: string, level: string) => void
  onCheckChange: (filter: string, isOn: boolean) => void
}

/** A switch for a filter that is on or off, and one row of levels for the rest. */
export const GuardrailFilterControl = ({
  control: { id, label, kind, value, options },
  onLevelChange,
  onCheckChange,
}: GuardrailFilterControlProps) =>
  kind === 'check' ? (
    <Switch
      label={label}
      checked={value === 'on'}
      onCheckedChange={(isOn) => onCheckChange(id, isOn)}
    />
  ) : (
    <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
      <span aria-hidden className='text-sm font-medium'>
        {label}
      </span>
      <SegmentedControl
        isBar
        label={label}
        value={value}
        options={options}
        onValueChange={(level) => onLevelChange(id, level)}
      />
    </div>
  )
