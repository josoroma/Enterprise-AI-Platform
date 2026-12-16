import { motion, type Transition } from 'motion/react'

import { ModelPickerBar } from '@/components/labs/model-picker-bar'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Radio } from '@/components/ui/radio'
import type { Locale } from '@/lib/i18n/types'
import { MODEL_PICKER_TEXT } from '@/lib/labs/model-picker/constants'
import type { RowView } from '@/lib/labs/model-picker/types'

type ModelPickerRowProps = {
  row: RowView
  locale: Locale
  order: number
  above: number
  transition: Transition
}

/**
 * A candidate: the whole row chooses it, and its name is the first thing read
 * out. The line for the note is always there, so no row moves when it fills.
 */
export const ModelPickerRow = ({
  row: { id, name, quality, month, share, isOut, note, verdict },
  locale,
  order,
  above,
  transition,
}: ModelPickerRowProps) => (
  <motion.label
    layout='position'
    layoutDependency={above}
    transition={transition}
    style={{ order }}
    data-out={isOut ? '' : undefined}
    data-verdict={verdict ?? undefined}
    className='group -mx-2 grid cursor-pointer grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 rounded-xl border border-transparent px-[calc(--spacing(2)-1px)] py-1 transition-colors hover:border-foreground/30 has-data-checked:border-signal has-data-checked:bg-signal/8 data-[verdict=right]:border-success data-[verdict=right]:bg-success/8 data-[verdict=wrong]:border-destructive data-[verdict=wrong]:bg-destructive/8 @xl:grid-cols-[2.25rem_11.5rem_6.5rem_minmax(0,1fr)] @xl:gap-x-3 forced-colors:not-has-data-checked:not-hover:border-[Canvas]'
  >
    {/* With large browser text the month moves below the name. */}
    <span className='col-start-2 row-start-1 flex flex-wrap items-center gap-x-2 @xl:contents'>
      <span className='flex flex-1 basis-22 items-center gap-2 @xl:col-start-2 @xl:row-start-1'>
        <Radio value={id} />
        <span className='min-w-0 leading-snug font-medium decoration-transparent transition-colors group-data-out:line-through group-data-out:decoration-current group-not-has-data-checked:group-data-out:text-muted-foreground'>
          {name}
        </span>
      </span>
      <span className='sr-only'>
        , {MODEL_PICKER_TEXT.quality[locale]} {quality},{' '}
      </span>
      <span className='ml-auto text-right text-sm font-medium tabular-nums group-not-has-data-checked:group-data-out:text-muted-foreground @xl:col-start-3 @xl:row-start-1'>
        {month}
      </span>
    </span>
    <span
      aria-hidden
      className='col-start-1 row-start-1 font-mono text-sm tabular-nums group-not-has-data-checked:group-data-out:text-muted-foreground'
    >
      {quality}
    </span>
    <span className='col-start-2 block min-h-9 pt-1 @sm:min-h-11 @xl:col-start-4 @xl:row-start-1 @xl:min-h-13 @xl:pt-4.5'>
      {/* The bar gets thinner in a narrow lab, and stays level with the name. */}
      <span className='block @xl:flex @xl:h-4 @xl:items-center'>
        <ModelPickerBar share={share} isOut={isOut} transition={transition} />
      </span>
      {note === null ? null : (
        <span className='flex items-center gap-1 pt-0.5 text-sm leading-tight @xl:pt-0'>
          <span className='sr-only'>
            , {MODEL_PICKER_TEXT[verdict ?? 'out'][locale]}:{' '}
          </span>
          {verdict === 'right' ? (
            <CheckIcon className='size-4 shrink-0 text-success' />
          ) : (
            <CrossIcon className='size-4 shrink-0 group-data-[verdict=wrong]:text-destructive' />
          )}
          {note}
        </span>
      )}
    </span>
  </motion.label>
)
