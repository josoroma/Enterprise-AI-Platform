import { LabPicker } from '@/components/labs/lab-picker'
import { SegmentedControl } from '@/components/ui/segmented-control'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { OVERLAP_SCORE_TEXT } from '@/lib/labs/overlap-score/constants'
import type { Option } from '@/lib/labs/overlap-score/types'

type OverlapScoreSummariesProps = {
  locale: Locale
  reference: string
  options: Option[]
  current: Option
  onSummaryChange: (id: string) => void
}

/**
 * The texts as a person reads them. A phone has a bar with the numbers and the
 * summary on screen, so that the drawing is right below. A wide lab lists all.
 */
export const OverlapScoreSummaries = ({
  locale,
  reference,
  options,
  current,
  onSummaryChange,
}: OverlapScoreSummariesProps) => {
  const label = OVERLAP_SCORE_TEXT.summaries[locale]
  return (
    <div className='@container'>
      <div className='grid grid-cols-[minmax(0,1fr)] gap-4'>
        <p className='max-w-[68ch] leading-relaxed text-pretty'>
          <span className='text-muted-foreground'>
            {OVERLAP_SCORE_TEXT.reference[locale]}:
          </span>{' '}
          {reference}
        </p>
        <div className='grid grid-cols-[minmax(0,1fr)] gap-3 @xl:hidden'>
          <SegmentedControl
            isBar
            label={label}
            value={current.id}
            options={options.map(({ id, number }) => ({
              value: id,
              label: String(number),
            }))}
            onValueChange={onSummaryChange}
          />
          {/* All in one cell, so the drawing stays where it is when a longer
              one opens. */}
          <div className='grid grid-cols-[minmax(0,1fr)]'>
            {options.map(({ id, number, text }) => (
              <p
                key={id}
                className={cn(
                  'col-start-1 row-start-1 leading-relaxed text-pretty',
                  id !== current.id && 'invisible',
                )}
              >
                <span className='text-muted-foreground'>
                  {fillText(OVERLAP_SCORE_TEXT.summary[locale], { number })}:
                </span>{' '}
                {text}
              </p>
            ))}
          </div>
        </div>
        <div className='hidden @xl:block'>
          <LabPicker
            locale={locale}
            label={label}
            options={options.map(({ id, number, text }) => ({
              id,
              text: `${number}. ${text}`,
            }))}
            value={current.id}
            onValueChange={onSummaryChange}
          />
        </div>
      </div>
    </div>
  )
}
