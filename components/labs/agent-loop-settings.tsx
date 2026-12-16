import { SegmentedControl } from '@/components/ui/segmented-control'
import { Slider } from '@/components/ui/slider'
import { Switch } from '@/components/ui/switch'
import type { Locale } from '@/lib/i18n/types'
import { AGENT_LOOP_TEXT } from '@/lib/labs/agent-loop/constants'
import type { ToolState } from '@/lib/labs/agent-loop/types'
import type { viewControls } from '@/lib/labs/agent-loop/utils'
import { OFF } from '@/lib/labs/constants'

type AgentLoopSettingsProps = {
  locale: Locale
  controls: ReturnType<typeof viewControls>
  onLapsChange: (laps: number) => void
  onSpendChange: (spend: number) => void
  onToolChange: (id: string, state: ToolState) => void
}

/** The limits first, then the tools, so each stays near its part of the loop. */
export const AgentLoopSettings = ({
  locale,
  controls: { laps, spend, tools },
  onLapsChange,
  onSpendChange,
  onToolChange,
}: AgentLoopSettingsProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-4'>
    <Slider
      label={AGENT_LOOP_TEXT.laps[locale]}
      {...laps}
      locale={locale}
      onValueChange={onLapsChange}
    />
    <div className='grid gap-2'>
      <span aria-hidden className='text-sm font-medium'>
        {AGENT_LOOP_TEXT.spend[locale]}
      </span>
      <SegmentedControl
        label={AGENT_LOOP_TEXT.spend[locale]}
        {...spend}
        isBar
        onValueChange={(limit) => onSpendChange(Number(limit))}
      />
    </div>
    <div
      role='group'
      aria-label={AGENT_LOOP_TEXT.tools[locale]}
      className='grid gap-2'
    >
      <span aria-hidden className='text-sm font-medium'>
        {AGENT_LOOP_TEXT.tools[locale]}
      </span>
      {tools.map(({ id, label, state, canFail }) =>
        canFail ? (
          <div key={id} className='grid gap-1.5 py-1'>
            <span aria-hidden className='text-sm font-medium'>
              {label}
            </span>
            <SegmentedControl<ToolState>
              label={label}
              value={state}
              options={[
                { value: 'on', label: AGENT_LOOP_TEXT.on[locale] },
                { value: OFF, label: AGENT_LOOP_TEXT.off[locale] },
                { value: 'fails', label: AGENT_LOOP_TEXT.fails[locale] },
              ]}
              isBar
              onValueChange={(next) => onToolChange(id, next)}
            />
          </div>
        ) : (
          <Switch
            key={id}
            label={label}
            checked={state !== OFF}
            onCheckedChange={(isOn) => onToolChange(id, isOn ? 'on' : OFF)}
          />
        ),
      )}
    </div>
  </div>
)
