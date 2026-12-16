import { InferenceModesStrip } from '@/components/labs/inference-modes-strip'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Radio } from '@/components/ui/radio'
import type { DayRow } from '@/lib/labs/inference-modes/types'

type InferenceModesRowProps = {
  row: DayRow
  id: string
  unit: string
  untried: string
  arrivesAt: number | null
  isSweeping: boolean
}

/** One way to answer: the button that chooses it, its day and how it went. */
export const InferenceModesRow = ({
  row,
  id,
  unit,
  untried,
  arrivesAt,
  isSweeping,
}: InferenceModesRowProps) => (
  <label className='-mx-2 grid cursor-pointer grid-cols-[minmax(0,1fr)] items-center gap-y-1.5 rounded-xl border border-transparent px-[calc(--spacing(2)-1px)] py-2 transition-colors hover:border-foreground/30 has-data-checked:border-signal has-data-checked:bg-signal/8 @xl:min-h-12 @xl:grid-cols-[26%_48%_26%]'>
    <span className='flex flex-wrap items-center justify-between gap-x-2 gap-y-1 @xl:contents'>
      <span className='flex items-center gap-2 font-medium'>
        <Radio value={row.mode} />
        {row.label}
      </span>
      {row.verdict ? (
        <span className='ml-auto flex flex-wrap items-center justify-end gap-x-2.5 text-sm @xl:col-start-3 @xl:row-start-1'>
          <span className='flex items-center gap-0.5'>
            {row.verdict.isGood ? (
              <CheckIcon className='size-4 shrink-0 text-success' />
            ) : (
              <CrossIcon className='size-4 shrink-0 text-destructive' />
            )}
            <span className='sr-only'> (</span>
            {row.verdict.text}
          </span>
          {row.cost ? (
            <span className='min-w-9 text-right font-medium tabular-nums'>
              <span className='sr-only'>, {unit}: </span>
              {row.cost}
            </span>
          ) : null}
          <span className='sr-only'>)</span>
        </span>
      ) : (
        <span className='ml-auto text-sm text-muted-foreground @xl:col-start-3 @xl:row-start-1'>
          <span className='sr-only'> (</span>
          {untried}
          <span className='sr-only'>)</span>
        </span>
      )}
    </span>
    <span className='block @xl:col-start-2 @xl:row-start-1'>
      <InferenceModesStrip
        row={row}
        id={id}
        arrivesAt={arrivesAt}
        isSweeping={isSweeping}
      />
    </span>
  </label>
)
