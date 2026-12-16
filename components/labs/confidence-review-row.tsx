import { ConfidenceReviewPlot } from '@/components/labs/confidence-review-plot'
import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Slider } from '@/components/ui/slider'
import type { Locale } from '@/lib/i18n/types'
import { CONFIDENCE, FRAMES } from '@/lib/labs/confidence-review/constants'
import type { RowView } from '@/lib/labs/confidence-review/types'

type ConfidenceReviewRowProps = RowView & {
  locale: Locale
  onThresholdChange: (id: string, threshold: number) => void
}

/** One group: its threshold, what was checked and what passes because of it. */
export const ConfidenceReviewRow = ({
  id,
  name,
  threshold,
  display,
  tone,
  verdict,
  text,
  checked,
  description,
  locale,
  onThresholdChange,
}: ConfidenceReviewRowProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-x-7 gap-y-1.5 @[40rem]:grid-cols-[minmax(0,1fr)_13.5rem] @[46rem]:grid-cols-[minmax(0,1fr)_17rem]'>
    <div>
      <Slider
        label={name}
        display={display}
        value={threshold}
        min={CONFIDENCE.min}
        max={CONFIDENCE.max}
        step={CONFIDENCE.step}
        locale={locale}
        onValueChange={(next) => onThresholdChange(id, next)}
      />
      {(['narrow', 'wide'] as const).map((size) => (
        <ConfidenceReviewPlot
          key={size}
          frame={FRAMES[size]}
          checked={checked}
          threshold={threshold}
          description={description}
          locale={locale}
          className={
            size === 'narrow' ? '@[40rem]:hidden' : 'hidden @[40rem]:block'
          }
        />
      ))}
    </div>
    <p className='flex items-start gap-2 text-sm leading-relaxed text-pretty @[40rem]:self-center'>
      {tone === 'unknown' ? (
        <span
          aria-hidden
          className='mt-px grid size-5 shrink-0 place-items-center rounded-full border border-foreground/60 text-xs font-semibold'
        >
          ?
        </span>
      ) : tone === 'good' ? (
        <CheckIcon className='mt-px size-5 shrink-0 text-success' />
      ) : (
        <CrossIcon className='mt-px size-5 shrink-0 text-destructive' />
      )}
      <span className='min-w-0 flex-1'>
        {verdict} {text}
      </span>
    </p>
  </div>
)
