'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { ToolRouterAnswer } from '@/components/labs/tool-router-answer'
import { ToolRouterBoard } from '@/components/labs/tool-router-board'
import { ToolRouterControls } from '@/components/labs/tool-router-controls'
import { ToolRouterSheet } from '@/components/labs/tool-router-sheet'
import { ToolRouterTallies } from '@/components/labs/tool-router-tallies'
import { Button } from '@/components/ui/button'
import { useToolRouterLab } from '@/hooks/use-tool-router-lab'
import { pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { LabProps } from '@/lib/labs/types'

/**
 * The changes go above the drawing and the explanation right under it, so a
 * phone shows the cables move and says why without scrolling.
 */
export const ToolRouterLab = ({ spec, locale }: LabProps<'tool-router'>) => {
  const { drawing, reading, ...lab } = useToolRouterLab({ spec, locale })
  const { boards, ...board } = drawing
  return (
    <LabFrame
      locale={locale}
      title={lab.title}
      task={lab.task}
      question={
        <>
          <p className='max-w-[68ch] leading-relaxed text-pretty'>
            {lab.story}
          </p>
          <ToolRouterControls
            locale={locale}
            switches={lab.switches}
            pickers={lab.pickers}
          />
        </>
      }
      reading={
        <>
          {reading.heard ? (
            <span className='sr-only'>{reading.heard} </span>
          ) : null}
          {reading.seen}
        </>
      }
      simulated={lab.simulated}
      controls={
        <>
          <LabGoal {...lab.goal} locale={locale} />
          <Button
            variant='outline'
            disabled={lab.isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={lab.onRestart}
          >
            {pick(LAB_TEXT.restart, locale)}
          </Button>
          <ToolRouterSheet locale={locale} sheet={lab.sheet} />
        </>
      }
    >
      <div className='@container'>
        <ToolRouterBoard
          {...board}
          board={boards.small}
          className='@[19rem]:hidden'
        />
        <ToolRouterBoard
          {...board}
          board={boards.narrow}
          className='mx-auto hidden max-w-md @[19rem]:block @[38rem]:hidden'
        />
        <ToolRouterBoard
          {...board}
          board={boards.wide}
          className='mx-auto hidden max-w-[46rem] @[38rem]:block'
        />
        <div className='mx-auto mt-3 grid max-w-[46rem] grid-cols-[minmax(0,1fr)] gap-3'>
          <ToolRouterTallies {...lab.tallies} />
          <ToolRouterAnswer
            change={lab.change}
            answer={lab.answer}
            codeWords={lab.codeWords}
          />
        </div>
      </div>
    </LabFrame>
  )
}
