import { ReviewPassesBadge } from '@/components/labs/review-passes-badge'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { ResultsView } from '@/lib/labs/review-passes/types'

/** Every problem there was, with what became of it and why. */
export const ReviewPassesResults = ({
  isComplete,
  headline,
  passes,
  results,
}: ResultsView) => {
  const Icon = isComplete ? CheckIcon : CrossIcon
  return (
    <div className='grid grid-cols-[minmax(0,1fr)] content-start gap-3'>
      <p className='leading-snug text-pretty'>
        <Icon
          className={cn(
            'mr-1 -ml-0.5 inline-block size-5 align-[-0.25em]',
            isComplete ? 'text-success' : 'text-destructive',
          )}
        />
        <strong className='font-semibold'>{headline}</strong>
        <span className='block text-sm text-muted-foreground'>{passes}</span>
      </p>
      <ol className='grid grid-cols-[minmax(0,1fr)] gap-3'>
        {results.map(({ id, number, text, isFound, why }) => (
          <li key={id} className='flex items-start gap-2.5'>
            <svg
              aria-hidden
              viewBox='0 0 22 22'
              className='mt-px size-[1.375rem] shrink-0'
            >
              <ReviewPassesBadge
                number={number}
                isFound={isFound}
                x={11}
                y={11}
                at={null}
              />
            </svg>
            <p className='min-w-0 flex-1 text-sm leading-relaxed text-pretty'>
              <span className='sr-only'>{number}. </span>
              {text}
              <span
                className={cn(
                  'block font-medium',
                  isFound ? 'text-success' : 'text-destructive',
                )}
              >
                {why}
              </span>
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}
