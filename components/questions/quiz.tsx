'use client'

import { ScriptNotice } from '@/components/layout/script-notice'
import { QuestionCard } from '@/components/questions/question-card'
import { QuizResult } from '@/components/questions/quiz-result'
import { Button } from '@/components/ui/button'
import { useQuiz } from '@/hooks/use-quiz'
import type { Question, Source, Term } from '@/lib/content/schema'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { QUIZ_PASS_SCORE } from '@/lib/progress/constants'
import type { LessonKey } from '@/lib/progress/types'
import { QUIZ_TEXT } from '@/lib/questions/constants'
import type { ReviewObjective } from '@/lib/questions/types'
import { shownQuestion } from '@/lib/questions/utils'

type QuizProps = {
  lessonKey: LessonKey
  questions: Question[]
  objectives: ReviewObjective[]
  /** The course prepares for an exam, so say that this bar is another one. */
  hasExam: boolean
  terms: Term[]
  sources: Source[]
  locale: Locale
}

export const Quiz = ({
  lessonKey,
  questions,
  objectives,
  hasExam,
  terms,
  sources,
  locale,
}: QuizProps) => {
  const quiz = useQuiz(lessonKey, questions)
  const { saved, grade, missing, announced, resultRef, promptRef } = quiz
  const missingText = (positions: number[]) =>
    positions.length > 0
      ? fillText(QUIZ_TEXT.missing[locale], { numbers: positions.join(', ') })
      : null
  return (
    <>
      <p className='mt-2 max-w-[68ch] leading-relaxed text-pretty'>
        {fillText(QUIZ_TEXT.bar[locale], {
          bar: formatPercent(QUIZ_PASS_SCORE),
        })}{' '}
        {hasExam ? QUIZ_TEXT.notExam[locale] : null}
      </p>
      <p className='mt-2 font-medium tabular-nums'>
        {saved
          ? fillText(QUIZ_TEXT.saved[locale], {
              best: formatPercent(saved.best),
              attempts: saved.attempts,
            })
          : QUIZ_TEXT.unsaved[locale]}
      </p>
      <ScriptNotice locale={locale} />
      <QuizResult
        ref={resultRef}
        grade={grade}
        best={saved?.best ?? 0}
        objectives={objectives}
        locale={locale}
      />
      <ol className='mt-8 grid grid-cols-[minmax(0,1fr)] gap-12'>
        {questions.map((question, index) => (
          <li key={question.id}>
            <QuestionCard
              question={shownQuestion(question, locale)}
              number={index + 1}
              terms={terms}
              sources={sources}
              locale={locale}
              chosen={quiz.chosenFor(question)}
              phase={quiz.phaseOf(question)}
              announce={false}
              promptRef={index === 0 ? promptRef : undefined}
              onChoose={(optionIds) => quiz.onChoose(question.id, optionIds)}
            />
          </li>
        ))}
      </ol>
      <div className='mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 sm:pl-14 noscript:hidden'>
        {grade ? (
          <Button
            key='retry'
            size='lg'
            variant='outline'
            onClick={quiz.onRetry}
          >
            {QUIZ_TEXT.retry[locale]}
          </Button>
        ) : (
          <Button key='submit' size='lg' onClick={quiz.onSubmit}>
            {QUIZ_TEXT.submit[locale]}
          </Button>
        )}
        <p className='tabular-nums'>{missingText(missing)}</p>
        <p aria-live='polite' className='sr-only'>
          {missingText(announced)}
        </p>
      </div>
    </>
  )
}
