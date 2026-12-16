'use client'

import { LabFrame } from '@/components/labs/lab-frame'
import { LabGoal } from '@/components/labs/lab-goal'
import { OverlapScoreBoard } from '@/components/labs/overlap-score-board'
import { OverlapScoreLadder } from '@/components/labs/overlap-score-ladder'
import { OverlapScoreMarks } from '@/components/labs/overlap-score-marks'
import { OverlapScoreSummaries } from '@/components/labs/overlap-score-summaries'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useOverlapScoreLab } from '@/hooks/use-overlap-score-lab'
import { LAB_TEXT } from '@/lib/labs/constants'
import { OVERLAP_SCORE_TEXT } from '@/lib/labs/overlap-score/constants'
import type { LabProps } from '@/lib/labs/types'

export const OverlapScoreLab = ({
  spec,
  locale,
}: LabProps<'overlap-score'>) => {
  const { view, showsJudge, isStill, ...on } = useOverlapScoreLab({
    spec,
    locale,
  })
  return (
    <LabFrame
      locale={locale}
      title={OVERLAP_SCORE_TEXT.title[locale]}
      task={OVERLAP_SCORE_TEXT.task[locale]}
      question={
        <OverlapScoreSummaries
          locale={locale}
          reference={view.reference}
          options={view.options}
          current={view.current}
          onSummaryChange={on.onSummaryChange}
        />
      }
      reading={view.reading}
      simulated={OVERLAP_SCORE_TEXT.simulated[locale]}
      controls={
        <>
          <OverlapScoreMarks
            ask={view.ask}
            marks={view.marks}
            onAnswer={on.onAnswer}
          />
          <LabGoal {...view.goal} locale={locale} />
          <Button
            variant='outline'
            disabled={view.isAtStart}
            focusableWhenDisabled
            className='justify-self-start'
            onClick={on.onRestart}
          >
            {LAB_TEXT.restart[locale]}
          </Button>
        </>
      }
    >
      <div className='@container'>
        <div className='mx-auto grid max-w-sm grid-cols-[minmax(0,1fr)] gap-x-6 gap-y-5 @xl:max-w-none @xl:grid-cols-2 @3xl:gap-x-10'>
          <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'>
            <OverlapScoreLadder
              ladder={view.ladder}
              picture={view.ladderPicture}
              summaryId={view.current.id}
              isStill={isStill}
            />
            <p className='px-2 text-sm leading-snug text-pretty text-muted-foreground @xl:px-0'>
              {OVERLAP_SCORE_TEXT.ladderNote[locale]}
            </p>
          </div>
          <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'>
            <div role='img' aria-label={view.boardPicture}>
              <OverlapScoreBoard
                board={view.boards.narrow}
                isStill={isStill}
                className='block @xl:hidden'
              />
              <OverlapScoreBoard
                board={view.boards.wide}
                isStill={isStill}
                className='hidden @xl:block'
              />
            </div>
            <p className='px-2 text-sm leading-snug text-pretty text-muted-foreground @xl:px-0'>
              {OVERLAP_SCORE_TEXT.boardNote[locale]}
            </p>
            <div className='px-2 @xl:px-0'>
              <Switch
                label={OVERLAP_SCORE_TEXT.showJudge[locale]}
                checked={showsJudge}
                onCheckedChange={on.onJudgeChange}
              />
            </div>
          </div>
        </div>
      </div>
    </LabFrame>
  )
}
