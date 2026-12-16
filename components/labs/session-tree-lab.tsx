'use client'

import { CaseStepper } from '@/components/labs/case-stepper'
import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { SessionTreeChoices } from '@/components/labs/session-tree-choices'
import { SessionTreeCommand } from '@/components/labs/session-tree-command'
import { SessionTreeDrawing } from '@/components/labs/session-tree-drawing'
import { SessionTreeVerdict } from '@/components/labs/session-tree-verdict'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useSessionTreeLab } from '@/hooks/use-session-tree-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { FRAMES, SESSION_TREE_TEXT } from '@/lib/labs/session-tree/constants'
import type { LabProps } from '@/lib/labs/types'

/** A tree of sessions over the files on disk, which the reader makes grow. */
export const SessionTreeLab = ({ spec, locale }: LabProps<'session-tree'>) => {
  const { casesRef, askRef, cases, tree, tell, ...lab } = useSessionTreeLab({
    spec,
    locale,
  })
  return (
    <LabFrame
      locale={locale}
      title={SESSION_TREE_TEXT.title[locale]}
      task={lab.task}
      question={
        <>
          <div ref={casesRef}>
            <CaseStepper
              {...cases}
              locale={locale}
              label={SESSION_TREE_TEXT.cases[locale]}
            />
          </div>
          <SessionTreeChoices
            locale={locale}
            ask={SESSION_TREE_TEXT.ask[locale]}
            askRef={askRef}
            choices={lab.choices}
            onChoose={lab.onChoose}
          />
          <SessionTreeCommand {...lab.command} />
          {tell ? (
            <Switch
              label={SESSION_TREE_TEXT.tell[locale]}
              checked={tell.isOn}
              onCheckedChange={tell.onChange}
            />
          ) : null}
        </>
      }
      controls={
        <>
          <LabGoal {...lab.goal} locale={locale} />
          <Button
            variant='outline'
            className='justify-self-start'
            disabled={lab.isAtStart}
            focusableWhenDisabled
            onClick={lab.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </>
      }
      reading={
        <>
          {/* The verdict is on screen under the drawing, and this is announced. */}
          {lab.story ? <span className='sr-only'>{lab.story} </span> : null}
          {lab.reading}
        </>
      }
      simulated={lab.note}
    >
      <div className='@container'>
        <SessionTreeDrawing
          {...tree}
          frame={FRAMES.narrow}
          className='mx-auto w-full max-w-md @xl:hidden'
        />
        <SessionTreeDrawing
          {...tree}
          frame={FRAMES.wide}
          className='mx-auto hidden w-full max-w-3xl @xl:block'
        />
        {lab.verdict ? (
          <SessionTreeVerdict
            {...lab.verdict}
            another={SESSION_TREE_TEXT.another[locale]}
            onAnother={lab.onAnother}
          />
        ) : null}
      </div>
    </LabFrame>
  )
}
