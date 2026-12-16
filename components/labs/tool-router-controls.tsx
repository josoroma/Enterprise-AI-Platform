import { ToolRouterLamp } from '@/components/labs/tool-router-lamp'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { Toggle } from '@/components/ui/toggle'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { TOOL_ROUTER_TEXT } from '@/lib/labs/tool-router/constants'

type ToolRouterControlsProps = {
  locale: Locale
  switches: readonly {
    id: string
    label: string
    isOn: boolean
    onChange: (isOn: boolean) => void
  }[]
  pickers: readonly {
    id: string
    label: string
    value: string
    options: { value: string; label: string }[]
    onChange: (value: string) => void
  }[]
}

/** Changes that stay on, close together, so a phone has room for the cables. */
export const ToolRouterControls = ({
  locale,
  switches,
  pickers,
}: ToolRouterControlsProps) => (
  <div className='flex flex-wrap gap-x-8 gap-y-3'>
    {switches.length > 0 ? (
      <div
        role='group'
        aria-label={pick(TOOL_ROUTER_TEXT.changes, locale)}
        className='flex flex-wrap gap-2'
      >
        {switches.map(({ id, label, isOn, onChange }) => (
          <Toggle key={id} pressed={isOn} onPressedChange={onChange}>
            <ToolRouterLamp />
            {label}
          </Toggle>
        ))}
      </div>
    ) : null}
    {pickers.map(({ id, label, value, options, onChange }) => (
      <SegmentedControl
        key={id}
        label={label}
        value={value}
        options={options}
        onValueChange={onChange}
      />
    ))}
  </div>
)
