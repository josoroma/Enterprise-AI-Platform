'use client'

import { DiffusionStepsGallery } from '@/components/labs/diffusion-steps-gallery'
import { DiffusionStepsProcess } from '@/components/labs/diffusion-steps-process'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { LabPicker } from '@/components/labs/lab-picker'
import { LabStepper } from '@/components/labs/lab-stepper'
import { Button } from '@/components/ui/button'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { useDiffusionStepsLab } from '@/hooks/use-diffusion-steps-lab'
import { DIFFUSION_STEPS_TEXT } from '@/lib/labs/diffusion-steps/constants'
import type { LabProps } from '@/lib/labs/types'

export const DiffusionStepsLab = ({
  spec,
  locale,
}: LabProps<'diffusion-steps'>) => {
  const { prompt, noise, process, stepper, button, gallery, goal, reading } =
    useDiffusionStepsLab({ spec, locale })

  return (
    <LabFrame
      locale={locale}
      title={DIFFUSION_STEPS_TEXT.title[locale]}
      task={DIFFUSION_STEPS_TEXT.task[locale]}
      reading={reading}
      simulated={DIFFUSION_STEPS_TEXT.simulated[locale]}
      question={
        <div className='@container'>
          <div className='grid grid-cols-[minmax(0,1fr)] items-start gap-x-8 gap-y-4 @xl:grid-cols-2'>
            <LabPicker
              {...prompt}
              locale={locale}
              label={DIFFUSION_STEPS_TEXT.prompt[locale]}
            />
            <SegmentedControl
              {...noise}
              label={DIFFUSION_STEPS_TEXT.noise[locale]}
            />
          </div>
        </div>
      }
      controls={<LabGoal {...goal} locale={locale} />}
    >
      <div className='@container'>
        {/* The steps follow the picture, so a thumb on them never covers it. */}
        <div className='mx-auto grid max-w-md grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-5 px-2 sm:px-0 @xl:max-w-none @xl:grid-cols-2'>
          <DiffusionStepsProcess {...process} />
          <div className='grid content-start gap-5'>
            <LabStepper
              {...stepper}
              locale={locale}
              label={DIFFUSION_STEPS_TEXT.step[locale]}
            />
            <Button
              variant='secondary'
              className='justify-self-start'
              onClick={button.onPress}
            >
              {button.label}
            </Button>
            <DiffusionStepsGallery {...gallery} />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
