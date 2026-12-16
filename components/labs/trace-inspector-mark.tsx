import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'

type TraceInspectorMarkProps = { locale: Locale; isRight: boolean }

/**
 * On the corner of an answer that was given. Inside, it would make the button
 * wider and push the month off the screen of a phone just when it fills.
 */
export const TraceInspectorMark = ({
  locale,
  isRight,
}: TraceInspectorMarkProps) => (
  <>
    <span className='sr-only'>
      {` (${TRACE_INSPECTOR_TEXT[isRight ? 'right' : 'ruledOut'][locale]})`}
    </span>
    <span
      className={cn(
        'absolute -top-1.5 right-1 grid size-5 place-items-center rounded-full border',
        isRight
          ? 'border-success bg-success text-background'
          : 'border-foreground bg-card text-foreground',
      )}
    >
      {isRight ? (
        <CheckIcon className='size-3.5' />
      ) : (
        <CrossIcon className='size-3.5' />
      )}
    </span>
  </>
)
