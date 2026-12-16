import type { RefObject } from 'react'

import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { DECISION_PATH_TEXT } from '@/lib/labs/decision-path/constants'
import type { DecisionPathView } from '@/lib/labs/decision-path/types'

type DecisionPathPromptProps = DecisionPathView['prompt'] & {
  locale: Locale
  promptRef: RefObject<HTMLParagraphElement | null>
}

/** The open question with its answers, or the end that the case reached. */
export const DecisionPathPrompt = ({
  locale,
  promptRef,
  caseText,
  number,
  text,
  detail,
  answers,
  reason,
  next,
  canGoBack,
  onAnswer,
  onBack,
}: DecisionPathPromptProps) => (
  <div
    role='group'
    aria-label={caseText}
    className='grid grid-cols-[minmax(0,1fr)] gap-4'
  >
    <p
      ref={promptRef}
      tabIndex={-1}
      className='flex max-w-[68ch] items-start gap-3 rounded-md leading-relaxed font-medium text-pretty'
    >
      <span
        aria-hidden
        className={cn(
          'mt-px grid size-6.5 shrink-0 place-items-center rounded-full border border-transparent font-mono text-sm text-background',
          number === null ? 'bg-success' : 'bg-signal',
        )}
      >
        {number ?? <CheckIcon className='size-4' />}
      </span>
      <span className='min-w-0 flex-1'>
        {number === null ? null : (
          <span className='sr-only'>
            {fillText(DECISION_PATH_TEXT.question[locale], { number })}{' '}
          </span>
        )}
        {text}
        {detail ? (
          <span className='block text-sm font-normal text-muted-foreground'>
            {' '}
            {detail}
          </span>
        ) : null}
      </span>
    </p>
    <div className='flex flex-wrap gap-x-4 gap-y-3'>
      {answers.map(({ id, label, isMissed }) => (
        <Button
          key={id}
          variant='secondary'
          disabled={isMissed}
          focusableWhenDisabled
          onClick={() => onAnswer(id)}
        >
          {isMissed ? <CrossIcon className='-ml-1 size-4' /> : null}
          {label}
          {isMissed ? (
            <span className='sr-only'>
              {' '}
              ({DECISION_PATH_TEXT.ruledOut[locale]})
            </span>
          ) : null}
        </Button>
      ))}
      {next ? (
        <Button
          variant={next.isRestart ? 'secondary' : 'primary'}
          onClick={next.onPress}
        >
          {next.label}
        </Button>
      ) : null}
      {canGoBack ? (
        <Button
          variant='outline'
          className='ml-auto'
          aria-label={DECISION_PATH_TEXT.back[locale]}
          onClick={onBack}
        >
          <span className='sm:hidden'>
            {DECISION_PATH_TEXT.backShort[locale]}
          </span>
          <span className='hidden sm:inline'>
            {DECISION_PATH_TEXT.back[locale]}
          </span>
        </Button>
      ) : null}
    </div>
    {/* Hidden from screen readers: the reading says it, and is announced. */}
    {reason ? (
      <p aria-hidden className='leading-relaxed text-pretty sm:hidden'>
        <span className='font-medium'>{DECISION_PATH_TEXT.whyNot[locale]}</span>{' '}
        {reason}
      </p>
    ) : null}
  </div>
)
