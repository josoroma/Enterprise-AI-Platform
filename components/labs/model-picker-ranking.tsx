import type { Transition } from 'motion/react'

import { ModelPickerLine } from '@/components/labs/model-picker-line'
import { ModelPickerRow } from '@/components/labs/model-picker-row'
import { RadioGroup } from '@/components/ui/radio'
import type { Locale } from '@/lib/i18n/types'
import { MODEL_PICKER_TEXT } from '@/lib/labs/model-picker/constants'
import type { PickerView } from '@/lib/labs/model-picker/types'

type ModelPickerRankingProps = Pick<
  PickerView,
  'heading' | 'rows' | 'above' | 'choice'
> & {
  locale: Locale
  minimum: number
  transition: Transition
  onChoose: (id: string) => void
}

/**
 * The candidates, from the highest quality to the lowest. The line of the
 * minimum climbs between them, and whoever is out keeps the place but loses
 * the bar. `order` moves the line, so the rows never leave the page.
 */
export const ModelPickerRanking = ({
  locale,
  heading,
  rows,
  above,
  minimum,
  choice,
  transition,
  onChoose,
}: ModelPickerRankingProps) => (
  <div className='@container px-2 sm:px-0'>
    {/* Each row's name already has what these two headings say. */}
    <div
      aria-hidden
      className='flex flex-wrap justify-between gap-x-4 pb-1 text-sm text-muted-foreground @xl:grid @xl:grid-cols-[2.25rem_11.5rem_6.5rem_minmax(0,1fr)] @xl:gap-x-3'
    >
      <span className='@xl:col-span-2'>
        {MODEL_PICKER_TEXT.quality[locale]}
      </span>
      <span className='text-right whitespace-nowrap'>{heading}</span>
    </div>
    <RadioGroup
      aria-label={MODEL_PICKER_TEXT.candidates[locale]}
      value={choice}
      onValueChange={(next) => {
        if (next !== null) onChoose(next)
      }}
      className='flex flex-col'
    >
      {rows.map((row, index) => (
        <ModelPickerRow
          key={row.id}
          row={row}
          locale={locale}
          order={2 * index}
          above={above}
          transition={transition}
        />
      ))}
      <ModelPickerLine
        locale={locale}
        minimum={minimum}
        order={2 * above - 1}
        above={above}
        transition={transition}
      />
    </RadioGroup>
  </div>
)
