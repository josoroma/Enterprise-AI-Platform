'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { PromptTestsActions } from '@/components/labs/prompt-tests-actions'
import { PromptTestsBoard } from '@/components/labs/prompt-tests-board'
import { PromptTestsChanges } from '@/components/labs/prompt-tests-changes'
import { PromptTestsPrompt } from '@/components/labs/prompt-tests-prompt'
import { Button } from '@/components/ui/button'
import { usePromptTestsLab } from '@/hooks/use-prompt-tests-lab'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { LabProps } from '@/lib/labs/types'

export const PromptTestsLab = ({ spec, locale }: LabProps<'prompt-tests'>) => {
  const { id, board, actions, changes, prompt, goal, reading, ...rest } =
    usePromptTestsLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={pick(PROMPT_TESTS_TEXT.title, locale)}
      task={pick(PROMPT_TESTS_TEXT.task, locale)}
      reading={reading.map(({ text, lang }, index) => (
        <span key={`${index}-${text}`} lang={lang}>
          {text}
        </span>
      ))}
      simulated={pick(PROMPT_TESTS_TEXT.simulated, locale)}
      controls={
        <>
          <div className='@container'>
            <div className='grid grid-cols-[minmax(0,1fr)] gap-5 @2xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]'>
              <PromptTestsChanges changes={changes} />
              <PromptTestsPrompt {...prompt} />
            </div>
          </div>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            disabled={rest.isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={rest.onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
        </>
      }
    >
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
        <PromptTestsBoard locale={locale} id={id} board={board} />
        <PromptTestsActions {...actions} locale={locale} />
      </div>
    </LabFrame>
  )
}
