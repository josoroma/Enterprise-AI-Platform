import { InferenceModesRow } from '@/components/labs/inference-modes-row'
import { RadioGroup } from '@/components/ui/radio'
import type { Locale } from '@/lib/i18n/types'
import type { DayRow, Mode } from '@/lib/labs/inference-modes/types'

type InferenceModesBoardProps = {
  locale: Locale
  id: string
  label: string
  /** What the number of each row counts. */
  unit: string
  untried: string
  rows: DayRow[]
  selected: Mode | null
  /** The request the closer look opens, as a share of the day. */
  arrivesAt: number | null
  isSweeping: boolean
  onModeChange: (mode: Mode) => void
}

/** The four ways to answer, each on its own copy of the day. */
export const InferenceModesBoard = ({
  locale,
  id,
  label,
  unit,
  untried,
  rows,
  selected,
  arrivesAt,
  isSweeping,
  onModeChange,
}: InferenceModesBoardProps) => (
  <div className='pt-3'>
    {/* Each button's name already has what these two headings say. */}
    <div
      aria-hidden
      className='flex flex-wrap items-baseline justify-between gap-x-4 text-sm'
    >
      <span className='font-medium'>{label}</span>
      <span className='ml-auto text-muted-foreground'>{unit}</span>
    </div>
    <RadioGroup
      aria-label={label}
      value={selected}
      onValueChange={(next) => {
        const row = rows.find(({ mode }) => mode === next)
        if (row) onModeChange(row.mode)
      }}
      className='grid grid-cols-[minmax(0,1fr)] gap-2 pt-1'
    >
      {rows.map((row) => (
        <InferenceModesRow
          key={row.mode}
          row={row}
          id={`${id}-${row.mode}`}
          unit={unit.toLocaleLowerCase(locale)}
          untried={untried}
          arrivesAt={arrivesAt}
          isSweeping={isSweeping && row.isSelected}
        />
      ))}
    </RadioGroup>
  </div>
)
