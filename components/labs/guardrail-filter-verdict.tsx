import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { Radio, RadioGroup } from '@/components/ui/radio'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import {
  GUARDRAIL_FILTER_TEXT,
  VERDICT_NAMES,
  VERDICTS,
} from '@/lib/labs/guardrail-filter/constants'
import type { Verdict } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterVerdictProps = {
  locale: Locale
  verdict: Verdict | null
  isRight: boolean
  onVerdictChange: (verdict: Verdict) => void
}

/** What is wrong with the answer, if anything. The mark says if it is so. */
export const GuardrailFilterVerdict = ({
  locale,
  verdict,
  isRight,
  onVerdictChange,
}: GuardrailFilterVerdictProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2'>
    <span aria-hidden className='font-medium'>
      {GUARDRAIL_FILTER_TEXT.whatFails[locale]}
    </span>
    <RadioGroup
      aria-label={GUARDRAIL_FILTER_TEXT.whatFails[locale]}
      value={verdict}
      onValueChange={(next) => {
        const chosen = VERDICTS.find((item) => item === next)
        if (chosen) onVerdictChange(chosen)
      }}
      className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,8.75rem),1fr))] gap-2 @xl:grid-cols-3'
    >
      {VERDICTS.map((item) => {
        const Icon = isRight ? CheckIcon : CrossIcon
        return (
          <label
            key={item}
            className='relative flex min-h-12 cursor-pointer flex-wrap items-center gap-x-2.5 gap-y-1 rounded-2xl border px-3 py-2 leading-snug transition-colors hover:bg-accent has-data-checked:border-signal has-data-checked:bg-signal/8'
          >
            <Radio value={item} />
            <span className='min-w-0 flex-1 basis-21'>
              {VERDICT_NAMES[item][locale]}
            </span>
            {item === verdict ? (
              // On the corner: beside the word it would split it on a phone.
              <span className='absolute -top-2 -right-2 rounded-full border border-signal bg-card p-0.5'>
                <Icon
                  className={cn(
                    'size-4.5',
                    isRight ? 'text-success' : 'text-destructive',
                  )}
                />
              </span>
            ) : null}
          </label>
        )
      })}
    </RadioGroup>
  </div>
)
