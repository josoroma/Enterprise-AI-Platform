import { PromptTestsMark } from '@/components/labs/prompt-tests-mark'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { CaseView } from '@/lib/labs/prompt-tests/types'

type PromptTestsAnswerProps = { locale: Locale } & Pick<
  CaseView,
  'intro' | 'answer' | 'answerMark' | 'expected' | 'reason'
>

/**
 * What the model answered in the last run, and why it went that way. It is a
 * little wider than the frame of the draft, so that their corners never meet.
 * With large browser text it goes below its mark, to keep its words whole.
 */
export const PromptTestsAnswer = ({
  locale,
  intro,
  answer,
  answerMark,
  expected,
  reason,
}: PromptTestsAnswerProps) => (
  <div className='relative -mx-1.5 mt-1 mb-2 flex flex-wrap items-start gap-x-2 gap-y-1 rounded-2xl border bg-card px-5 py-3 text-sm leading-relaxed text-pretty @[38rem]:px-5.5'>
    <svg
      aria-hidden
      viewBox='-14 -14 28 28'
      className='mt-0.5 size-4.5 shrink-0'
    >
      <PromptTestsMark mark={answerMark} radius={13} />
    </svg>
    <div className='grid min-w-0 flex-1 basis-32 gap-1.5'>
      <p>
        {intro}{' '}
        <span lang={answer.lang} className='font-medium'>
          {answer.text}
        </span>
      </p>
      {expected ? (
        <p>
          {pick(PROMPT_TESTS_TEXT.expected, locale)}{' '}
          <span lang={expected.lang} className='font-medium'>
            {expected.text}
          </span>
        </p>
      ) : null}
      <p className='text-muted-foreground'>{reason}</p>
    </div>
  </div>
)
