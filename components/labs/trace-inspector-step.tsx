import { TraceInspectorVerdict } from '@/components/labs/trace-inspector-verdict'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import type {
  StepView,
  TraceInspectorView,
} from '@/lib/labs/trace-inspector/types'

type TraceInspectorStepProps = {
  locale: Locale
  step: StepView
  onMark: TraceInspectorView['onMark']
}

/**
 * One step, which is a button. The one just marked keeps its focus, and the
 * rest leave the tab order once there is nothing left to mark. `disabled` would
 * turn their text gray in a contrast theme, and it is still there to be read.
 */
export const TraceInspectorStep = ({
  locale,
  step: { index, name, shows, verdict, canMark, isMarked },
  onMark,
}: TraceInspectorStepProps) => (
  <li className='relative'>
    <button
      type='button'
      aria-disabled={!canMark}
      tabIndex={canMark || isMarked ? undefined : -1}
      onClick={() => onMark(index)}
      className={cn(
        'flex size-full min-h-26 touch-manipulation flex-col items-start gap-1.5 rounded-2xl border bg-card p-[min(0.875rem,4.4cqi)] text-left transition-colors',
        canMark
          ? 'cursor-pointer border-foreground/25 hover:border-signal hover:bg-accent'
          : 'cursor-default',
        verdict === 'failed' && 'border-destructive',
        verdict === 'repaired' && 'border-success',
      )}
    >
      <span className='flex w-full flex-wrap items-center gap-x-2 gap-y-1 leading-tight font-medium'>
        <span
          className={cn(
            'grid size-6 shrink-0 place-items-center rounded-full border font-mono text-sm transition-colors',
            verdict === null && 'border-foreground/60',
            verdict === 'well' && 'border-signal bg-signal text-background',
            verdict === 'failed' &&
              'border-destructive bg-destructive text-background',
            verdict === 'after' && 'border-dashed border-destructive',
            verdict === 'repaired' &&
              'border-success bg-success text-background',
            verdict === 'gone' && 'border-foreground/60',
          )}
        >
          {index + 1}
        </span>
        <span className='min-w-0 flex-1 basis-24'>{name}</span>
      </span>
      <span
        className={cn(
          'text-[0.9375rem] leading-snug',
          (verdict === 'repaired' || verdict === 'gone') &&
            'text-muted-foreground',
        )}
      >
        {shows.map(({ text, isCode }, at) =>
          isCode ? (
            <code key={at} translate='no' className='font-mono text-[0.92em]'>
              {text}
            </code>
          ) : (
            text
          ),
        )}
      </span>
      {verdict ? (
        <TraceInspectorVerdict locale={locale} verdict={verdict} />
      ) : null}
    </button>
  </li>
)
