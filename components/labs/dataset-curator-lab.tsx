'use client'

import { DatasetCuratorAnswers } from '@/components/labs/dataset-curator-answers'
import { DatasetCuratorBubbles } from '@/components/labs/dataset-curator-bubbles'
import { DatasetCuratorExample } from '@/components/labs/dataset-curator-example'
import { DatasetCuratorModel } from '@/components/labs/dataset-curator-model'
import { DatasetCuratorPiles } from '@/components/labs/dataset-curator-piles'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useDatasetCuratorLab } from '@/hooks/use-dataset-curator-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { DATASET_CURATOR_TEXT } from '@/lib/labs/dataset-curator/constants'
import type { LabProps } from '@/lib/labs/types'

export const DatasetCuratorLab = ({
  spec,
  locale,
}: LabProps<'dataset-curator'>) => {
  const {
    example,
    narrow,
    wide,
    topics,
    training,
    transition,
    still,
    ...view
  } = useDatasetCuratorLab({ spec, locale })
  const { runs } = training
  const piles = {
    locale,
    tiles: view.tiles,
    name: view.pilesName,
    fed: training.fed,
    runs,
    still,
    transition,
    onOpen: view.onOpen,
    onTileKeyDown: view.onTileKeyDown,
  }
  const bubbles = { locale, topics, runs, still }

  return (
    <LabFrame
      locale={locale}
      title={DATASET_CURATOR_TEXT.title[locale]}
      task={DATASET_CURATOR_TEXT.task[locale]}
      question={
        example ? (
          <DatasetCuratorExample
            locale={locale}
            example={example}
            sizes={view.sizes}
            transition={transition}
            onActionChange={view.onActionChange}
            onPrevious={view.onPrevious}
            onNext={view.onNext}
          />
        ) : null
      }
      reading={view.reading}
      simulated={DATASET_CURATOR_TEXT.simulated[locale]}
      controls={
        <>
          <LabGoal {...view.goal} locale={locale} />
          <Button
            variant='outline'
            className='justify-self-start'
            disabled={view.isAtStart}
            focusableWhenDisabled
            onClick={view.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </>
      }
    >
      <div className='@container -mx-2 -mt-1.5 sm:mx-0 sm:mt-0'>
        {/* CSS picks the drawing, so the static page is right before scripts. */}
        <div className='mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] @xl:max-w-none'>
          <p className='px-2 pb-1.5 text-[0.8125rem] leading-snug text-muted-foreground @xl:px-0 @xl:pb-3 @xl:text-sm'>
            {DATASET_CURATOR_TEXT.legend[locale]}
          </p>
          <DatasetCuratorPiles
            {...piles}
            piles={narrow.piles}
            className='@xl:hidden'
          />
          <DatasetCuratorPiles
            {...piles}
            piles={wide.piles}
            className='hidden @xl:block'
          />
          <DatasetCuratorModel
            locale={locale}
            narrow={narrow.strip}
            wide={wide.strip}
            name={view.lessonsName}
            status={training.status}
            isPending={training.isPending}
            runs={runs}
            still={still}
            onTrain={training.onTrain}
          />
          <DatasetCuratorBubbles
            {...bubbles}
            piles={narrow.piles}
            className='@xl:hidden'
          />
          <DatasetCuratorBubbles
            {...bubbles}
            piles={wide.piles}
            className='hidden @xl:block'
          />
          <DatasetCuratorAnswers {...bubbles} />
        </div>
      </div>
    </LabFrame>
  )
}
