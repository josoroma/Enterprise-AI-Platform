import { SegmentedControl } from '@/components/ui/segmented-control'
import { Switch } from '@/components/ui/switch'
import type { ChangeView } from '@/lib/labs/prompt-tests/types'
import { OFF } from '@/lib/labs/constants'

type PromptTestsChangesProps = { changes: ChangeView[] }

/** What can go in the prompt: a switch for one text, a choice for two. */
export const PromptTestsChanges = ({ changes }: PromptTestsChangesProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'>
    {changes.map(({ id, label, value, options, isSwitch, onValueChange }) =>
      isSwitch ? (
        <Switch
          key={id}
          label={label}
          checked={value !== OFF}
          onCheckedChange={(isOn) =>
            onValueChange(isOn ? (options.at(-1)?.value ?? OFF) : OFF)
          }
        />
      ) : (
        <SegmentedControl
          key={id}
          label={label}
          value={value}
          options={options}
          onValueChange={onValueChange}
        />
      ),
    )}
  </div>
)
