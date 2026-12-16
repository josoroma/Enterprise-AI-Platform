'use client'

import { CodeExplorerDrawing } from '@/components/labs/code-explorer-drawing'
import { CodeExplorerResult } from '@/components/labs/code-explorer-result'
import { CodeExplorerSteps } from '@/components/labs/code-explorer-steps'
import { CodeExplorerTools } from '@/components/labs/code-explorer-tools'
import { CodeExplorerVerdict } from '@/components/labs/code-explorer-verdict'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { Button } from '@/components/ui/button'
import { useCodeExplorerLab } from '@/hooks/use-code-explorer-lab'
import { pick } from '@/lib/i18n/utils'
import { CODE_EXPLORER_TEXT } from '@/lib/labs/code-explorer/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

export const CodeExplorerLab = ({
  spec,
  locale,
}: LabProps<'code-explorer'>) => {
  const { steps, tools, scene, verdict, result, goal, ...rest } =
    useCodeExplorerLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={pick(CODE_EXPLORER_TEXT.title, locale)}
      task={rest.task}
      question={
        <>
          <CodeExplorerSteps locale={locale} steps={steps} />
          <CodeExplorerTools locale={locale} tools={tools} />
        </>
      }
      controls={
        <>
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
      reading={
        <>
          {/* The verdict is on screen beside the files, and this is announced. */}
          <span className='sr-only'>
            {verdict.tone === 'part'
              ? null
              : `${pick(CODE_EXPLORER_TEXT[verdict.tone], locale)} `}
            {verdict.text}{' '}
          </span>
          {rest.reading}
        </>
      }
      simulated={pick(CODE_EXPLORER_TEXT.simulated, locale)}
    >
      <div className='@container'>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-4 @[40rem]:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]'>
          <CodeExplorerDrawing locale={locale} scene={scene} />
          <div className='grid grid-cols-[minmax(0,1fr)] grid-rows-[auto_minmax(0,1fr)] gap-4 px-2 @[40rem]:px-0'>
            <CodeExplorerVerdict locale={locale} verdict={verdict} />
            <CodeExplorerResult locale={locale} result={result} />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
