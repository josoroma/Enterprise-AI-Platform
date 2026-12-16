'use client'

import type { RefObject } from 'react'

import { ExamClock } from '@/components/exam/exam-clock'
import { ExamMap } from '@/components/exam/exam-map'
import { ExamScenario } from '@/components/exam/exam-scenario'
import { ExamSubmit } from '@/components/exam/exam-submit'
import { LessonLink } from '@/components/exam/lesson-link'
import { CitedSources } from '@/components/lesson/cited-sources'
import { QuestionCard } from '@/components/questions/question-card'
import { ArrowLeftIcon } from '@/components/ui/arrow-left-icon'
import { ArrowRightIcon } from '@/components/ui/arrow-right-icon'
import { Button } from '@/components/ui/button'
import { FlagIcon } from '@/components/ui/flag-icon'
import { Toggle } from '@/components/ui/toggle'
import { useExamRun } from '@/hooks/use-exam-run'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamPaper } from '@/lib/exam/types'
import { mapCounts } from '@/lib/exam/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamAttempt } from '@/lib/progress/schema'

type ExamRunProps = {
  paper: ExamPaper
  attempt: ExamAttempt
  headingRef: RefObject<HTMLHeadingElement | null>
  locale: Locale
  onMove: (change: () => void) => void
}

/** One question at a time, beside the map that jumps to any other. */
export const ExamRun = ({
  paper,
  attempt,
  headingRef,
  locale,
  onMove,
}: ExamRunProps) => {
  const run = useExamRun(paper, attempt, headingRef, onMove)
  const { question, items, index } = run
  if (!question) return null
  const isLast = index === items.length - 1
  const counts = mapCounts(items)
  return (
    <div className='grid grid-cols-1 items-start gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_20.25rem]'>
      <div>
        {attempt.clock === 'off' ? null : (
          <ExamClock
            isShown={attempt.clock === 'shown'}
            saved={attempt.seconds}
            minutes={paper.minutes}
            locale={locale}
            onToggle={run.onClockToggle}
            onTick={run.onTick}
            onStop={run.onClockStop}
            onTimeUp={run.onTimeUp}
          />
        )}
        <h2
          ref={headingRef}
          tabIndex={-1}
          className='mb-4 rounded-sm text-2xl font-semibold tracking-tight tabular-nums'
        >
          {fillText(EXAM_TEXT.position[locale], {
            number: index + 1,
            total: items.length,
          })}
        </h2>
        {run.scenario ? (
          <ExamScenario scenario={run.scenario} locale={locale} />
        ) : null}
        <QuestionCard
          key={question.id}
          question={question}
          terms={[]}
          sources={run.sources}
          locale={locale}
          chosen={run.chosen}
          isAnswered={run.isExplained}
          isInstant={run.isInstant}
          onChoose={(optionIds) => run.onChoose(question.id, optionIds)}
        />
        {run.lesson ? (
          <p className='mt-3 flex flex-wrap items-center gap-x-2'>
            {EXAM_TEXT.lesson[locale]}{' '}
            <LessonLink lesson={run.lesson} locale={locale} />
          </p>
        ) : null}
        <div className='mt-8 flex flex-wrap gap-3'>
          <Button
            variant='outline'
            disabled={index === 0}
            onClick={() => run.onGo(index - 1)}
          >
            <ArrowLeftIcon className='size-5' />
            {EXAM_TEXT.previous[locale]}
          </Button>
          {isLast ? (
            <Button
              key='submit'
              aria-haspopup='dialog'
              onClick={() => run.onAsk()}
            >
              {EXAM_TEXT.submit[locale]}
            </Button>
          ) : (
            <Button key='next' onClick={() => run.onGo(index + 1)}>
              {EXAM_TEXT.next[locale]}
              <ArrowRightIcon className='size-5' />
            </Button>
          )}
          <Toggle
            pressed={run.isFlagged}
            onPressedChange={(on) => run.onFlag(question.id, on)}
          >
            <FlagIcon />
            {EXAM_TEXT.flag[locale]}
          </Toggle>
        </div>
        {run.sources.length > 0 ? (
          <section aria-labelledby='question-sources' className='mt-10'>
            <h3 id='question-sources' className='text-lg font-semibold'>
              {EXAM_TEXT.sources[locale]}
            </h3>
            <CitedSources sources={run.sources} locale={locale} />
          </section>
        ) : null}
      </div>
      <ExamMap
        items={items}
        counts={counts}
        feedback={attempt.feedback}
        currentId={question.id}
        locale={locale}
        onGo={run.onGo}
      >
        {isLast ? null : (
          <Button
            variant='outline'
            aria-haspopup='dialog'
            className='mt-6'
            onClick={() => run.onAsk()}
          >
            {EXAM_TEXT.submit[locale]}
          </Button>
        )}
      </ExamMap>
      <ExamSubmit
        open={run.dialog.open}
        reason={run.dialog.reason}
        counts={counts}
        locale={locale}
        finalFocus={run.focusAfterDialog}
        onOpenChange={run.onDialogChange}
      />
    </div>
  )
}
