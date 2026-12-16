import { TraceInspectorMark } from '@/components/labs/trace-inspector-mark'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'
import type {
  AnswersView,
  TraceInspectorView,
} from '@/lib/labs/trace-inspector/types'

type TraceInspectorAnswersProps = AnswersView &
  Pick<TraceInspectorView, 'onMark' | 'onRepair'> & { locale: Locale }

/**
 * "Everything went well" and, once a step has failed, what can be repaired. The
 * right answer stays clear to read, and pressing it again does nothing.
 */
export const TraceInspectorAnswers = ({
  locale,
  allWell,
  parts,
  onMark,
  onRepair,
}: TraceInspectorAnswersProps) => (
  <>
    {allWell ? (
      <Button
        variant='outline'
        disabled={allWell.isWrong}
        focusableWhenDisabled
        aria-disabled={allWell.isRight || undefined}
        className={cn(
          'relative mx-2 justify-self-start px-[min(1.25rem,5vw)]! sm:mx-0',
          allWell.isRight && 'ring-2 ring-success',
        )}
        onClick={() => onMark(null)}
      >
        {TRACE_INSPECTOR_TEXT.allWell[locale]}
        {allWell.isRight || allWell.isWrong ? (
          <TraceInspectorMark locale={locale} isRight={allWell.isRight} />
        ) : null}
      </Button>
    ) : null}
    {parts ? (
      <div
        role='group'
        aria-label={TRACE_INSPECTOR_TEXT.partQuestion[locale]}
        className='grid grid-cols-[minmax(0,1fr)] gap-2.5 px-2 sm:px-0'
      >
        <p aria-hidden className='font-medium'>
          {TRACE_INSPECTOR_TEXT.partQuestion[locale]}
        </p>
        <div className='flex flex-wrap gap-3'>
          {parts.map(({ id, label, isRight, isWrong, canChoose }) => (
            <Button
              key={id}
              variant='secondary'
              disabled={!canChoose && !isRight}
              focusableWhenDisabled={isWrong}
              aria-disabled={isRight || undefined}
              className={cn(
                'relative px-[min(1.25rem,5vw)]!',
                isRight && 'ring-2 ring-success',
              )}
              onClick={() => onRepair(id)}
            >
              {label}
              {isRight || isWrong ? (
                <TraceInspectorMark locale={locale} isRight={isRight} />
              ) : null}
            </Button>
          ))}
        </div>
      </div>
    ) : null}
  </>
)
