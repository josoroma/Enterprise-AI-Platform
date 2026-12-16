import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { MarkView } from '@/lib/labs/error-report/types'

type ErrorReportMarkProps = { mark: MarkView }

/** Whether a field says what happened. It keeps its room until it can tell. */
export const ErrorReportMark = ({ mark }: ErrorReportMarkProps) => {
  const Icon = mark?.isTrue === false ? CrossIcon : CheckIcon
  return (
    <span className='size-5 shrink-0'>
      {mark ? (
        <>
          <Icon
            key={String(mark.isTrue)}
            className={cn(
              'size-5 animate-pop',
              mark.isTrue ? 'text-success' : 'text-destructive',
            )}
          />
          {mark.isTrue ? <span className='sr-only'>{mark.text}</span> : null}
        </>
      ) : null}
    </span>
  )
}
