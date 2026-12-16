import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { QUIZ_PASS_SCORE } from '@/lib/progress/constants'
import { QUIZ_TEXT } from '@/lib/questions/constants'
import type { QuizGrade, ReviewObjective } from '@/lib/questions/types'
import { quizOutcome } from '@/lib/questions/utils'

type QuizResultProps = {
  grade: QuizGrade | null
  /** The best score saved, this one included. */
  best: number
  objectives: ReviewObjective[]
  locale: Locale
  onRetry: () => void
}

/**
 * After the last question, where the reader is once every one has an answer. In
 * the page before there is a result, because a screen reader only announces
 * changes inside a live region it already knows.
 */
export const QuizResult = ({
  grade,
  best,
  objectives,
  locale,
  onRetry,
}: QuizResultProps) => {
  const bar = formatPercent(QUIZ_PASS_SCORE)
  return (
    <section
      aria-label={grade ? QUIZ_TEXT.result[locale] : undefined}
      className={cn(
        'rounded-3xl',
        grade &&
          'mt-10 animate-reveal border bg-card p-5 text-card-foreground sm:p-7',
      )}
    >
      <div aria-live='polite'>
        {grade ? (
          <>
            <p className='text-3xl font-semibold tracking-tight text-balance tabular-nums'>
              {fillText(QUIZ_TEXT.score[locale], {
                right: grade.right,
                total: grade.total,
                percent: formatPercent(grade.score),
              })}
            </p>
            <p className='mt-2 max-w-[62ch] text-lg leading-relaxed text-pretty'>
              {fillText(QUIZ_TEXT[quizOutcome(grade.score, best)][locale], {
                bar,
                best: formatPercent(best),
              })}
            </p>
          </>
        ) : null}
      </div>
      {grade ? (
        <>
          <h3 className='mt-6 text-lg font-semibold'>
            {QUIZ_TEXT.byObjective[locale]}
          </h3>
          <ul className='mt-3 grid gap-4 border-t pt-4'>
            {objectives.map((objective) => {
              const result = grade.objectives.find(
                (item) => item.objectiveId === objective.id,
              )
              if (!result) return null
              const solid = result.right === result.total
              return (
                <li key={objective.id} className='flex gap-3 leading-relaxed'>
                  <span className='flex h-[1lh] shrink-0 items-center'>
                    {solid ? (
                      <CheckIcon className='size-5 text-success' />
                    ) : (
                      <CrossIcon className='size-5 text-destructive' />
                    )}
                  </span>
                  <div className='min-w-0'>
                    <p className='font-medium text-pretty'>{objective.text}</p>
                    <p className='tabular-nums'>
                      {fillText(
                        QUIZ_TEXT[solid ? 'objectiveRight' : 'objectiveWrong'][
                          locale
                        ],
                        { right: result.right, total: result.total },
                      )}
                    </p>
                    {solid ? null : (
                      <p className='flex flex-wrap items-center gap-x-3'>
                        {QUIZ_TEXT.whereToReview[locale]}
                        {objective.sections.map((section) => (
                          <a
                            key={section.anchor}
                            href={`#${section.anchor}`}
                            className={cn(
                              'inline-flex min-h-11 items-center',
                              TEXT_LINK,
                            )}
                          >
                            {section.title}
                          </a>
                        ))}
                      </p>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
          <Button
            size='lg'
            variant='outline'
            className='mt-6'
            onClick={onRetry}
          >
            {QUIZ_TEXT.retry[locale]}
          </Button>
        </>
      ) : null}
    </section>
  )
}
