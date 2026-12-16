'use client'

import { ExamResult } from '@/components/exam/exam-result'
import { ExamRun } from '@/components/exam/exam-run'
import { ExamStart } from '@/components/exam/exam-start'
import { useExam } from '@/hooks/use-exam'
import type { ExamProps } from '@/lib/exam/types'

/** A practice exam: what it is like, the questions, then the result. */
export const Exam = ({ paper, rules, areas, locale }: ExamProps) => {
  const {
    stage,
    attempt,
    history,
    panelRef,
    headingRef,
    onMove,
    onStart,
    onRestart,
    onBack,
  } = useExam(paper)
  return (
    <div ref={panelRef} className='mt-10'>
      {attempt && stage === 'run' ? (
        <ExamRun
          key={attempt.started}
          paper={paper}
          attempt={attempt}
          headingRef={headingRef}
          locale={locale}
          onMove={onMove}
        />
      ) : null}
      {attempt && stage === 'result' ? (
        <ExamResult
          key={attempt.started}
          paper={paper}
          attempt={attempt}
          history={history}
          headingRef={headingRef}
          locale={locale}
          onRestart={onRestart}
        />
      ) : null}
      {stage === 'start' ? (
        <ExamStart
          minutes={paper.minutes}
          rules={rules}
          areas={areas}
          attempt={attempt}
          history={history}
          headingRef={headingRef}
          locale={locale}
          onStart={onStart}
          onBack={onBack}
        />
      ) : null}
    </div>
  )
}
