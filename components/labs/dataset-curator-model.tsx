import { DatasetCuratorStrip } from '@/components/labs/dataset-curator-strip'
import { Button } from '@/components/ui/button'
import type { Locale } from '@/lib/i18n/types'
import { DATASET_CURATOR_TEXT } from '@/lib/labs/dataset-curator/constants'
import type { Strip } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorModelProps = {
  locale: Locale
  narrow: Strip
  wide: Strip
  name: string
  status: string
  isPending: boolean
  runs: number
  still: boolean
  onTrain: () => void
}

/**
 * The model, under the columns, with its button inside. What it saw stays in
 * it until it is trained again. An outline leaves its inside as wide as the
 * drawings above and below, so their columns line up.
 */
export const DatasetCuratorModel = ({
  locale,
  narrow,
  wide,
  name,
  status,
  isPending,
  runs,
  still,
  onTrain,
}: DatasetCuratorModelProps) => (
  <div className='relative grid grid-cols-[minmax(0,1fr)] rounded-2xl bg-card outline-2 -outline-offset-2 outline-signal'>
    <div className='flex flex-wrap items-center justify-between gap-x-2 gap-y-2 px-3.5 pt-2.5 pb-0.5 @xl:gap-x-6 @xl:px-4 @xl:pt-3 @xl:pb-1'>
      <div className='min-w-0 flex-1 basis-24 leading-snug'>
        <h4 className='font-semibold'>{DATASET_CURATOR_TEXT.model[locale]}</h4>
        <p className='text-[0.8125rem] tabular-nums @xl:text-sm'>{status}</p>
      </div>
      <Button
        disabled={!isPending}
        focusableWhenDisabled
        size='compact'
        className='w-34 scroll-mb-20 leading-tight text-balance @md:w-auto @xl:scroll-mb-64 @xl:leading-normal'
        onClick={onTrain}
      >
        {DATASET_CURATOR_TEXT.train[locale]}
      </Button>
    </div>
    <div role='img' aria-label={name}>
      <DatasetCuratorStrip
        strip={narrow}
        runs={runs}
        still={still}
        className='@xl:hidden'
      />
      <DatasetCuratorStrip
        strip={wide}
        runs={runs}
        still={still}
        className='hidden @xl:block'
      />
    </div>
  </div>
)
