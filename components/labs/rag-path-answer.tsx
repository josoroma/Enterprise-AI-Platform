import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { DashIcon } from '@/components/ui/dash-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { RAG_PATH_TEXT } from '@/lib/labs/rag-path/constants'
import type { RagPathView } from '@/lib/labs/rag-path/types'

type RagPathAnswerProps = { locale: Locale; answer: RagPathView['answer'] }

/** Room for a long answer, so the controls below it stay where they are. */
export const RagPathAnswer = ({ locale, answer }: RagPathAnswerProps) => {
  const result = answer?.result
  const Icon =
    result === 'right'
      ? CheckIcon
      : result === 'outdated'
        ? CrossIcon
        : DashIcon
  return (
    <div
      className={cn(
        'min-h-40 rounded-2xl border px-4 py-3 transition-colors duration-300 @min-[19rem]:min-h-35',
        answer ? 'border-signal' : 'border-dashed border-foreground/50',
      )}
    >
      <p className='flex flex-wrap items-center justify-between gap-x-3 text-sm'>
        <span className='font-medium'>
          {pick(RAG_PATH_TEXT.answer, locale)}
        </span>
        {answer ? (
          <span className='flex items-center gap-1 font-semibold'>
            <Icon
              className={cn(
                'size-5 shrink-0',
                result === 'right' && 'text-success',
                result === 'outdated' && 'text-destructive',
              )}
            />
            {answer.word}
          </span>
        ) : null}
      </p>
      {answer ? (
        <>
          <p className='mt-1 leading-snug text-pretty'>{answer.text}</p>
          {answer.cites ? (
            <p className='mt-1 text-sm leading-snug text-muted-foreground'>
              {answer.cites}
            </p>
          ) : null}
        </>
      ) : (
        <p className='mt-1 text-muted-foreground'>
          {pick(RAG_PATH_TEXT.noAnswer, locale)}
        </p>
      )}
    </div>
  )
}
