'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { CommandRunBoard } from '@/components/labs/command-run-board'
import { CommandRunCommand } from '@/components/labs/command-run-command'
import { CommandRunOptions } from '@/components/labs/command-run-options'
import { CommandRunVerdict } from '@/components/labs/command-run-verdict'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useCommandRunLab } from '@/hooks/use-command-run-lab'
import { COMMAND_RUN_TEXT } from '@/lib/labs/command-run/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * On a phone the runs come right after the options, so the reader sees what a
 * choice did, and the whole command is below them. A wide lab has it beside the
 * options.
 */
export const CommandRunLab = ({ spec, locale }: LabProps<'command-run'>) => {
  const {
    casesRef,
    questionRef,
    cases,
    options,
    verdict,
    command,
    runs,
    next,
    goal,
    reading,
  } = useCommandRunLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={COMMAND_RUN_TEXT.title[locale]}
      task={COMMAND_RUN_TEXT.task[locale]}
      question={
        <>
          <p className='max-w-[68ch] leading-relaxed text-pretty'>
            {spec.story[locale]}
          </p>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={COMMAND_RUN_TEXT.problems[locale]}
            />
          </div>
        </>
      }
      controls={
        <>
          {next ? (
            <Button
              variant={next.isRestart ? 'secondary' : 'primary'}
              className='justify-self-start'
              onClick={next.onPress}
            >
              {next.label}
            </Button>
          ) : null}
          <LabGoal {...goal} locale={locale} />
        </>
      }
      reading={
        <>
          {/* It is on screen next to the options, and a reading is announced. */}
          <span className='sr-only'>{reading.verdict}</span>
          {reading.runs}
        </>
      }
      simulated={COMMAND_RUN_TEXT.simulated[locale]}
    >
      <div className='@container'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-3 @[40rem]:grid-cols-2 @[40rem]:gap-y-5'>
          <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-2.5 px-2 sm:px-0'>
            <p
              ref={questionRef}
              tabIndex={-1}
              className='justify-self-start rounded-md font-medium'
            >
              {COMMAND_RUN_TEXT.question[locale]}
            </p>
            <CommandRunOptions {...options} locale={locale} />
            <CommandRunVerdict {...verdict} locale={locale} />
          </div>
          <CommandRunCommand {...command} locale={locale} />
          <CommandRunBoard {...runs} locale={locale} />
        </div>
      </div>
    </LabFrame>
  )
}
