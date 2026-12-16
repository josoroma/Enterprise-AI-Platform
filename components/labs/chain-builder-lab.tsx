'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { ChainBuilderDrawing } from '@/components/labs/chain-builder-drawing'
import { ChainBuilderLinks } from '@/components/labs/chain-builder-links'
import { ChainBuilderSample } from '@/components/labs/chain-builder-sample'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { useChainBuilderLab } from '@/hooks/use-chain-builder-lab'
import {
  CHAIN_BUILDER_TEXT,
  KIND_TEXT,
} from '@/lib/labs/chain-builder/constants'
import type { LabProps } from '@/lib/labs/types'

export const ChainBuilderLab = ({
  spec,
  locale,
}: LabProps<'chain-builder'>) => {
  const { drawing, cases, links, sample, goal, reading } = useChainBuilderLab({
    spec,
    locale,
  })
  return (
    <LabFrame
      locale={locale}
      title={CHAIN_BUILDER_TEXT.title[locale]}
      task={CHAIN_BUILDER_TEXT.task[locale]}
      question={
        <>
          <CaseStepper
            {...cases}
            locale={locale}
            label={CHAIN_BUILDER_TEXT.orders[locale]}
          />
          <ChainBuilderLinks {...links} locale={locale} />
        </>
      }
      controls={<LabGoal {...goal} locale={locale} />}
      reading={reading}
      simulated={KIND_TEXT[spec.connectorKind].simulated[locale]}
    >
      <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
        <ChainBuilderDrawing {...drawing} />
        <ChainBuilderSample {...sample} locale={locale} />
      </div>
    </LabFrame>
  )
}
