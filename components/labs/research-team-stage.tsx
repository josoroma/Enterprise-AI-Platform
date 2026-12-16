import type { Ref } from 'react'

import { ResearchTeamAnswers } from '@/components/labs/research-team-answers'
import { CheckIcon } from '@/components/ui/check-icon'
import { Toolbar, ToolbarButton } from '@/components/ui/toolbar'
import type { Locale } from '@/lib/i18n/types'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'
import type {
  AnswerView,
  Blame,
  Call,
  Stage,
  StageView,
} from '@/lib/labs/research-team/types'

type ResearchTeamStageProps = {
  locale: Locale
  attach: Ref<HTMLDivElement>
  stages: readonly StageView[]
  stage: { id: Stage; name: string; story: string; ask: string }
  answers: readonly AnswerView[] | null
  onStageChange: (stage: Stage) => void
  onAnswer: (id: Blame | Call) => void
}

/** The four stages, what has just happened at this one and what it asks. */
export const ResearchTeamStage = ({
  locale,
  attach,
  stages,
  stage,
  answers,
  onStageChange,
  onAnswer,
}: ResearchTeamStageProps) => (
  <div ref={attach} className='@container grid grid-cols-[minmax(0,1fr)] gap-3'>
    <div className='flex flex-wrap items-center gap-x-3 gap-y-2 @xl:gap-x-4'>
      <Toolbar
        aria-label={RESEARCH_TEAM_TEXT.stages[locale]}
        current={stage.id}
      >
        {stages.map(({ id, number, label, isSolved }) => (
          <ToolbarButton
            key={id}
            aria-label={label}
            value={id}
            onClick={() => onStageChange(id)}
          >
            {number}
            {isSolved ? <CheckIcon className='size-3.5 text-success' /> : null}
          </ToolbarButton>
        ))}
      </Toolbar>
      <p className='min-w-0 flex-1 basis-16 text-sm leading-tight font-semibold @xl:text-base'>
        {stage.name}
      </p>
    </div>
    {/* It takes the focus when the reader moves on to another stage. */}
    <p
      data-story
      tabIndex={-1}
      className='max-w-[68ch] text-[0.9375rem] leading-[1.45] text-pretty outline-none @xl:text-base @xl:leading-relaxed'
    >
      {stage.story}
    </p>
    {/* Buttons name their group with it, so it is read once. */}
    <p aria-hidden={answers !== null} className='font-medium text-pretty'>
      {stage.ask}
    </p>
    {answers ? (
      <ResearchTeamAnswers
        locale={locale}
        label={stage.ask}
        answers={answers}
        onAnswer={onAnswer}
      />
    ) : null}
  </div>
)
