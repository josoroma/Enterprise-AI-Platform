'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { ModelPickerNeeds } from '@/components/labs/model-picker-needs'
import { ModelPickerRanking } from '@/components/labs/model-picker-ranking'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useModelPickerLab } from '@/hooks/use-model-picker-lab'
import {
  MEASURE_TEXT,
  MODEL_PICKER_TEXT,
} from '@/lib/labs/model-picker/constants'
import type { LabProps } from '@/lib/labs/types'

export const ModelPickerLab = ({ spec, locale }: LabProps<'model-picker'>) => {
  const { jobRef, needsRef, cases, cache, next, ...lab } = useModelPickerLab({
    spec,
    locale,
  })
  return (
    <LabFrame
      locale={locale}
      title={MODEL_PICKER_TEXT.title[locale]}
      task={MODEL_PICKER_TEXT.task[locale]}
      question={
        <>
          <div ref={jobRef}>
            {cases.length > 1 ? (
              <CaseStepper
                locale={locale}
                label={MODEL_PICKER_TEXT.jobs[locale]}
                cases={cases}
                value={lab.jobId}
                onValueChange={lab.onJobChange}
              />
            ) : (
              <p className='max-w-[68ch] leading-relaxed text-pretty'>
                {cases[0]?.text}
              </p>
            )}
          </div>
          <ModelPickerNeeds
            locale={locale}
            promptRef={needsRef}
            needs={lab.needs}
            quality={lab.quality}
            onNeedToggle={lab.onNeedToggle}
            onQualityChange={lab.onQualityChange}
          />
        </>
      }
      controls={
        <>
          <div className='flex flex-wrap items-center gap-x-4 gap-y-3'>
            <Button
              disabled={!lab.canAnswer}
              focusableWhenDisabled
              onClick={lab.onAnswer}
            >
              {MODEL_PICKER_TEXT.choose[locale]}
            </Button>
            {next ? (
              <Button variant='secondary' onClick={lab.onNext}>
                {next.label}
              </Button>
            ) : null}
          </div>
          {cache ? (
            <div className='grid gap-1'>
              <Switch
                label={MODEL_PICKER_TEXT.cache[locale]}
                checked={cache.isOn}
                onCheckedChange={lab.onCacheChange}
              />
              <p className='text-sm leading-relaxed text-pretty text-muted-foreground'>
                {cache.help}
              </p>
            </div>
          ) : null}
          <LabGoal {...lab.goal} locale={locale} />
        </>
      }
      reading={lab.reading}
      simulated={MEASURE_TEXT[spec.measure].simulated[locale]}
    >
      <ModelPickerRanking
        locale={locale}
        heading={lab.heading}
        rows={lab.rows}
        above={lab.above}
        minimum={lab.quality.value}
        choice={lab.choice}
        transition={lab.transition}
        onChoose={lab.onChoose}
      />
    </LabFrame>
  )
}
