import { TraceInspectorStep } from '@/components/labs/trace-inspector-step'
import { TraceInspectorTrack } from '@/components/labs/trace-inspector-track'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { TRACE_INSPECTOR_TEXT } from '@/lib/labs/trace-inspector/constants'
import type { TraceInspectorView } from '@/lib/labs/trace-inspector/types'

type TraceInspectorStepsProps = Pick<
  TraceInspectorView,
  'steps' | 'track' | 'timing' | 'onMark'
> & { locale: Locale }

/**
 * The track and what each step shows. The track runs down beside the steps on
 * a phone and above them in a wide lab. Every step takes the same room, so the
 * track knows where each one is without measuring the text.
 */
export const TraceInspectorSteps = ({
  locale,
  steps,
  track,
  timing,
  onMark,
}: TraceInspectorStepsProps) => (
  <div className='relative pl-[calc(var(--u)*3.5)] [--u:min(1rem,5cqi)] @2xl:pt-[calc(var(--u)*3.5)] @2xl:pl-0'>
    <div role='img' aria-label={track.picture}>
      <TraceInspectorTrack
        track={track}
        timing={timing}
        isWide={false}
        className='@2xl:hidden'
      />
      <TraceInspectorTrack
        track={track}
        timing={timing}
        isWide
        className='hidden @2xl:block'
      />
    </div>
    <ol
      role='list'
      aria-label={TRACE_INSPECTOR_TEXT.steps[locale]}
      className={cn(
        'grid auto-rows-fr grid-cols-[minmax(0,1fr)] gap-[calc(var(--u)*0.625)]',
        '@2xl:auto-cols-fr @2xl:grid-flow-col @2xl:auto-rows-auto @2xl:grid-cols-none',
      )}
    >
      {steps.map((step) => (
        <TraceInspectorStep
          key={step.index}
          locale={locale}
          step={step}
          onMark={onMark}
        />
      ))}
    </ol>
  </div>
)
