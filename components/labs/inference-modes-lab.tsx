'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { InferenceModesBoard } from '@/components/labs/inference-modes-board'
import { InferenceModesCloser } from '@/components/labs/inference-modes-closer'
import { InferenceModesLegend } from '@/components/labs/inference-modes-legend'
import { InferenceModesLane } from '@/components/labs/inference-modes-lane'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { useInferenceModesLab } from '@/hooks/use-inference-modes-lab'
import { INFERENCE_MODES_TEXT } from '@/lib/labs/inference-modes/constants'
import type { LabProps } from '@/lib/labs/types'

export const InferenceModesLab = ({
  spec,
  locale,
}: LabProps<'inference-modes'>) => {
  const { view, id, jobId, isSweeping, transition, onJobChange, onModeChange } =
    useInferenceModesLab({ spec, locale })
  const { cases, requests, rows, selected, closer, reading, goal } = view

  return (
    <LabFrame
      locale={locale}
      title={INFERENCE_MODES_TEXT.title[locale]}
      task={INFERENCE_MODES_TEXT.task[locale]}
      reading={reading}
      simulated={INFERENCE_MODES_TEXT.simulated[locale]}
      question={
        <CaseStepper
          locale={locale}
          label={INFERENCE_MODES_TEXT.jobs[locale]}
          cases={cases}
          value={jobId}
          onValueChange={onJobChange}
        />
      }
      controls={<LabGoal {...goal} locale={locale} />}
    >
      <div className='@container px-2 sm:px-0'>
        <InferenceModesLane
          {...requests}
          arrivesAt={closer.arrivesAt}
          sweep={isSweeping ? `${jobId} ${selected}` : null}
        />
        <InferenceModesBoard
          locale={locale}
          id={id}
          label={INFERENCE_MODES_TEXT.modes[locale]}
          unit={INFERENCE_MODES_TEXT.unit[locale]}
          untried={INFERENCE_MODES_TEXT.untried[locale]}
          rows={rows}
          selected={selected}
          arrivesAt={closer.arrivesAt}
          isSweeping={isSweeping}
          onModeChange={onModeChange}
        />
        <InferenceModesCloser {...closer} transition={transition} />
        <InferenceModesLegend
          working={INFERENCE_MODES_TEXT.working[locale]}
          idle={INFERENCE_MODES_TEXT.idle[locale]}
          note={INFERENCE_MODES_TEXT.legend[locale]}
        />
      </div>
    </LabFrame>
  )
}
