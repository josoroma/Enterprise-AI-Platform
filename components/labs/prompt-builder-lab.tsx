'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { PromptBuilderAnswer } from '@/components/labs/prompt-builder-answer'
import { PromptBuilderNeeds } from '@/components/labs/prompt-builder-needs'
import { PromptBuilderRequest } from '@/components/labs/prompt-builder-request'
import { PromptBuilderThreads } from '@/components/labs/prompt-builder-threads'
import { PromptBuilderWindow } from '@/components/labs/prompt-builder-window'
import { Button } from '@/components/ui/button'
import { usePromptBuilderLab } from '@/hooks/use-prompt-builder-lab'
import { cn } from '@/lib/design/cn'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { PROMPT_BUILDER_TEXT } from '@/lib/labs/prompt-builder/constants'
import type { LabProps } from '@/lib/labs/types'

export const PromptBuilderLab = ({
  spec,
  locale,
}: LabProps<'prompt-builder'>) => {
  const { attachPlane, places, threads, transition, window, ...view } =
    usePromptBuilderLab({ spec, locale })
  return (
    <LabFrame
      locale={locale}
      title={pick(PROMPT_BUILDER_TEXT.title, locale)}
      task={pick(PROMPT_BUILDER_TEXT[window ? 'taskWindow' : 'task'], locale)}
      reading={view.reading}
      simulated={view.simulated}
      controls={
        <>
          <LabGoal {...view.goal} locale={locale} />
          <Button
            variant='outline'
            disabled={view.isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={view.onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
        </>
      }
    >
      {/* The pieces come before the answer on a phone, so that a piece and the
          lines it changes share the screen. */}
      <div className='@container -mr-1 -ml-2 grid grid-cols-[minmax(0,1fr)] gap-5 sm:mx-0'>
        {window ? (
          <PromptBuilderWindow {...window} transition={transition} />
        ) : null}
        <div
          ref={attachPlane}
          className={cn(
            'relative grid grid-cols-[minmax(0,1fr)] gap-x-16 gap-y-5',
            window
              ? '@2xl:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)]'
              : '@2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]',
          )}
        >
          <PromptBuilderThreads
            threads={threads}
            places={places}
            transition={transition}
          />
          <PromptBuilderRequest
            locale={locale}
            request={view.request}
            pieces={view.pieces}
            total={view.total}
          />
          <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-5'>
            <PromptBuilderAnswer
              locale={locale}
              lines={view.lines}
              gone={view.gone}
              noAnswer={view.noAnswer}
              pieces={view.pieces}
              transition={transition}
              glow={view.glow}
              onAskAgain={view.onAskAgain}
            />
            <PromptBuilderNeeds locale={locale} {...view.needs} />
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
