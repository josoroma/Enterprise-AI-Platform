import { Button } from '@/components/ui/button'
import { CheckIcon } from '@/components/ui/check-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { CODE_EXPLORER_TEXT } from '@/lib/labs/code-explorer/constants'
import type { StepsView } from '@/lib/labs/code-explorer/types'
import { LAB_TEXT } from '@/lib/labs/constants'

type CodeExplorerStepsProps = { locale: Locale; steps: StepsView }

/** Where the job is, what this step asks, and the button that goes on. */
export const CodeExplorerSteps = ({
  locale,
  steps: { ask, nodes, action },
}: CodeExplorerStepsProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2.5'>
    <div className='flex min-h-11 flex-wrap items-center justify-between gap-x-3 gap-y-2'>
      <ol
        aria-label={pick(CODE_EXPLORER_TEXT.steps, locale)}
        className='flex items-center'
      >
        {nodes.map(({ id, isDone, isCurrent }, index) => (
          <li
            key={id}
            aria-current={isCurrent ? 'step' : undefined}
            className={cn(
              'flex items-center before:h-0.5 before:w-1.5 first:before:hidden sm:before:w-6',
              isDone || isCurrent
                ? 'before:bg-signal'
                : 'before:bg-foreground/25',
            )}
          >
            <span className='sr-only'>
              {fillText(pick(CODE_EXPLORER_TEXT.stepOf, locale), {
                at: index + 1,
                total: nodes.length,
              })}
              {isDone ? ` (${pick(LAB_TEXT.done, locale)})` : ''}
            </span>
            <span
              aria-hidden
              className={cn(
                'grid size-6 place-items-center rounded-full border-2 text-[0.8125rem] leading-none font-semibold transition-colors',
                isDone
                  ? 'border-success bg-success text-background'
                  : isCurrent
                    ? 'border-signal text-signal'
                    : 'border-foreground/35 text-muted-foreground',
              )}
            >
              {isDone ? (
                <CheckIcon className='size-4 animate-pop' />
              ) : (
                index + 1
              )}
            </span>
          </li>
        ))}
      </ol>
      <Button
        disabled={action.isDisabled}
        focusableWhenDisabled
        size='compact'
        className='px-3.5'
        onClick={action.onPress}
      >
        {action.label}
      </Button>
    </div>
    <p className='max-w-[62ch] leading-snug font-medium text-pretty'>{ask}</p>
  </div>
)
