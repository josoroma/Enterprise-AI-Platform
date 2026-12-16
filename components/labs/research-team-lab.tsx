'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { ResearchTeamActions } from '@/components/labs/research-team-actions'
import { ResearchTeamBoard } from '@/components/labs/research-team-board'
import { ResearchTeamKey } from '@/components/labs/research-team-key'
import { ResearchTeamStage } from '@/components/labs/research-team-stage'
import { ResearchTeamVerdict } from '@/components/labs/research-team-verdict'
import { Button } from '@/components/ui/button'
import { useResearchTeamLab } from '@/hooks/use-research-team-lab'
import { fillText } from '@/lib/i18n/utils'
import {
  BOARDS,
  NEED,
  ORIENTATION,
  RESEARCH_TEAM_TEXT,
} from '@/lib/labs/research-team/constants'
import type { LabProps } from '@/lib/labs/types'

export const ResearchTeamLab = ({
  spec,
  locale,
}: LabProps<'research-team'>) => {
  const { drawing, reading, goal, restart, ...lab } = useResearchTeamLab({
    spec,
    locale,
  })
  const board = {
    drawing,
    stop: lab.stop,
    transition: lab.transition,
    locale,
    onPartPress: lab.onPartPress,
    onPartKeyDown: lab.onPartKeyDown,
    onAgentPress: lab.onAgentPress,
    onAgentKeyDown: lab.onAgentKeyDown,
  }
  return (
    <LabFrame
      locale={locale}
      title={RESEARCH_TEAM_TEXT.title[locale]}
      task={RESEARCH_TEAM_TEXT.task[locale]}
      question={
        <ResearchTeamStage
          locale={locale}
          attach={lab.top}
          stages={lab.stages}
          stage={lab.stage}
          answers={lab.answers}
          onStageChange={lab.onStageChange}
          onAnswer={lab.onAnswer}
        />
      }
      reading={<ResearchTeamVerdict {...reading} locale={locale} />}
      simulated={fillText(RESEARCH_TEAM_TEXT.simulated[locale], {
        need: NEED,
        orientation: ORIENTATION,
      })}
      controls={
        <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3'>
          <LabGoal {...goal} locale={locale} />
          <Button
            variant='outline'
            disabled={restart.isOff}
            focusableWhenDisabled
            onClick={lab.onRestart}
          >
            {restart.label}
          </Button>
        </div>
      }
    >
      <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
        {/* CSS picks the drawing, so the static page is right before scripts. */}
        <ResearchTeamBoard
          {...board}
          board={BOARDS.narrow}
          className='mx-auto max-w-md @xl:hidden'
        />
        <ResearchTeamBoard
          {...board}
          board={BOARDS.wide}
          className='hidden @xl:block'
        />
        {/* A phone shows the answer next to the map. The same words are below,
            where they are announced. */}
        <p
          aria-hidden
          className='min-h-[4lh] px-2 text-[0.9375rem] leading-[1.45] text-pretty sm:px-0 @xl:hidden'
        >
          <ResearchTeamVerdict {...reading} locale={locale} />
        </p>
        <div className='@xl:hidden'>
          <ResearchTeamKey locale={locale} />
        </div>
        <div className='flex flex-wrap items-center justify-between gap-x-6 gap-y-3 @xl:min-h-11'>
          <div className='hidden @xl:block'>
            <ResearchTeamKey locale={locale} />
          </div>
          <ResearchTeamActions
            locale={locale}
            send={lab.send}
            canGoOn={lab.canGoOn}
            onSend={lab.onSend}
            onNext={lab.onNext}
          />
        </div>
      </div>
    </LabFrame>
  )
}
