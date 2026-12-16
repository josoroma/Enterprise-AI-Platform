import { PromptTestsAnswer } from '@/components/labs/prompt-tests-answer'
import { PromptTestsRow } from '@/components/labs/prompt-tests-row'
import { PromptTestsStrip } from '@/components/labs/prompt-tests-strip'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { CaseView, PromptTestsView } from '@/lib/labs/prompt-tests/types'

type PromptTestsCaseProps = {
  locale: Locale
  id: string
  item: CaseView
  row: number
  board: PromptTestsView['board']
}

/** A case is a button: its question, its thread and, once open, its answer. */
export const PromptTestsCase = ({
  locale,
  id,
  item: { text, mark, change, isOpen, onToggle, ...answer },
  row,
  board: { narrow, wide, hasMoved, transitions },
}: PromptTestsCaseProps) => {
  const [narrowLine, wideLine] = [narrow.lines[row], wide.lines[row]]
  return (
    <li>
      <button
        type='button'
        aria-expanded={isOpen}
        aria-controls={id}
        onClick={onToggle}
        className='block min-h-11 w-full cursor-pointer touch-manipulation rounded-xl text-left transition-colors hover:bg-foreground/4'
      >
        <PromptTestsRow
          className='items-center'
          name={
            <span className='flex items-center gap-1 py-1 pr-1 @[38rem]:gap-2 @[38rem]:pr-4'>
              <svg
                aria-hidden
                viewBox='0 0 12 12'
                className={cn(
                  'size-3 shrink-0 fill-none stroke-signal transition-transform duration-200',
                  isOpen && 'rotate-90',
                )}
              >
                <path
                  d='m4 2 4 4-4 4'
                  strokeWidth={2}
                  strokeLinecap='round'
                  strokeLinejoin='round'
                />
              </svg>
              <span
                lang={text.lang}
                className={cn(
                  'min-w-0 text-[0.8125rem] leading-tight text-pretty wrap-anywhere @[38rem]:text-[0.9375rem]',
                  isOpen ? 'font-medium' : 'line-clamp-5',
                )}
              >
                {text.text}
              </span>
              <span className='sr-only'>
                {[mark, ...(change ? [change] : [])]
                  .map((key) => ` ${pick(PROMPT_TESTS_TEXT[key], locale)}.`)
                  .join('')}
              </span>
            </span>
          }
          narrow={
            narrowLine ? (
              <PromptTestsStrip
                line={narrowLine}
                frame={narrow.frame}
                row={row}
                hasMoved={hasMoved}
                transitions={transitions}
              />
            ) : null
          }
          wide={
            wideLine ? (
              <PromptTestsStrip
                line={wideLine}
                frame={wide.frame}
                row={row}
                hasMoved={hasMoved}
                transitions={transitions}
              />
            ) : null
          }
        />
      </button>
      <div id={id}>
        {isOpen ? <PromptTestsAnswer locale={locale} {...answer} /> : null}
      </div>
    </li>
  )
}
