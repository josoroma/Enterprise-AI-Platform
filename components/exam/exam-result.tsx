'use client'

import type { RefObject } from 'react'

import { AreaResult } from '@/components/exam/area-result'
import { ExamHistory } from '@/components/exam/exam-history'
import { ExamLessons } from '@/components/exam/exam-lessons'
import { ExamReview } from '@/components/exam/exam-review'
import { CitedSources } from '@/components/lesson/cited-sources'
import { Button } from '@/components/ui/button'
import { useExamResult } from '@/hooks/use-exam-result'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamPaper } from '@/lib/exam/types'
import { timeUsedText } from '@/lib/exam/utils'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamAttempt, ExamRecord } from '@/lib/progress/schema'
import { QUIZ_TEXT } from '@/lib/questions/constants'

type ExamResultProps = {
  paper: ExamPaper
  attempt: ExamAttempt
  history: ExamRecord[]
  headingRef: RefObject<HTMLHeadingElement | null>
  locale: Locale
  onRestart: () => void
}

/**
 * The score and the areas side by side, so the lowest one is in sight, then
 * the lessons to review and the questions explained.
 */
export const ExamResult = ({
  paper,
  attempt,
  history,
  headingRef,
  locale,
  onRestart,
}: ExamResultProps) => {
  const result = useExamResult(paper, attempt, history)
  const { grade, previous, sources } = result
  return (
    <div className='grid grid-cols-1 gap-16'>
      <div className='grid grid-cols-1 items-start gap-x-16 gap-y-10 lg:grid-cols-2 lg:grid-rows-[auto_1fr]'>
        <div>
          <h2
            ref={headingRef}
            tabIndex={-1}
            className='rounded-sm text-3xl font-semibold tracking-tight text-balance tabular-nums sm:text-4xl'
          >
            {fillText(QUIZ_TEXT.score[locale], {
              right: grade.right,
              total: grade.total,
              percent: formatPercent(grade.score),
            })}
          </h2>
          <p className='mt-4 max-w-[62ch] text-lg leading-relaxed text-pretty'>
            {EXAM_TEXT.resultNote[locale]}{' '}
            {timeUsedText(attempt, paper.minutes, locale)}
          </p>
          <Button
            size='lg'
            variant='outline'
            className='mt-6'
            onClick={onRestart}
          >
            {EXAM_TEXT.again[locale]}
          </Button>
        </div>
        <section aria-labelledby='exam-result-areas' className='lg:row-span-2'>
          <h2
            id='exam-result-areas'
            className='text-xl font-semibold tracking-tight'
          >
            {EXAM_TEXT.byArea[locale]}
          </h2>
          <ul className='mt-4 border-b'>
            {grade.areas.map((area) => (
              <AreaResult
                key={area.id}
                area={area}
                previous={previous?.areas[area.id]}
                locale={locale}
              />
            ))}
          </ul>
        </section>
        {history.length > 1 ? (
          <ExamHistory history={history} locale={locale} />
        ) : null}
      </div>
      <ExamLessons areas={grade.areas} locale={locale} />
      <ExamReview
        questions={result.questions}
        attempt={attempt}
        lessons={paper.lessons}
        scenarios={paper.scenarios}
        sources={sources}
        filter={result.filter}
        counts={result.counts}
        listRef={result.listRef}
        isVisible={result.isVisible}
        locale={locale}
        onFilter={result.onFilter}
      />
      {sources.length > 0 ? (
        <section aria-labelledby='exam-sources'>
          <h2
            id='exam-sources'
            className='text-2xl font-semibold tracking-tight'
          >
            {EXAM_TEXT.sources[locale]}
          </h2>
          <CitedSources sources={sources} locale={locale} />
        </section>
      ) : null}
    </div>
  )
}
