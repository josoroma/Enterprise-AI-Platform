import { EXAM_TEXT } from '@/lib/exam/constants'
import { formatDay, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import type { ExamRecord } from '@/lib/progress/schema'
import { bestAttempt, share } from '@/lib/progress/utils'

type ExamHistoryProps = { history: ExamRecord[]; locale: Locale }

/** The attempts this device remembers, the latest first. */
export const ExamHistory = ({ history, locale }: ExamHistoryProps) => {
  const best = bestAttempt(history)
  if (!best) return null
  return (
    <section aria-labelledby='exam-history-title'>
      <h3
        id='exam-history-title'
        className='text-xl font-semibold tracking-tight'
      >
        {EXAM_TEXT.attempts[locale]}
      </h3>
      <ol className='mt-4 border-b'>
        {history.toReversed().map((record) => (
          <li
            key={record.number}
            className='flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t py-3 leading-relaxed'
          >
            <p>
              <span className='font-medium'>
                {fillText(EXAM_TEXT.attempt[locale], {
                  number: record.number,
                })}
              </span>{' '}
              {record === best && history.length > 1 ? (
                <span className='ml-2 rounded-full border border-foreground/60 px-2.5 py-0.5 text-sm font-medium'>
                  {EXAM_TEXT.bestMark[locale]}
                </span>
              ) : null}
              <span className='block text-sm text-muted-foreground'>
                {formatDay(record.day, locale)}
              </span>
            </p>
            <p className='font-medium tabular-nums'>
              {fillText(EXAM_TEXT.areaScore[locale], {
                right: record.right,
                total: record.total,
                percent: formatPercent(share(record)),
              })}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}
