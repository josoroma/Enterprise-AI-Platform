import { GuardrailFilterKey } from '@/components/labs/guardrail-filter-key'
import type { Locale } from '@/lib/i18n/types'
import {
  BANDS,
  GUARDRAIL_FILTER_TEXT,
  SURE_NAMES,
} from '@/lib/labs/guardrail-filter/constants'
import type { Sure } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterLegendProps = {
  locale: Locale
  sure: readonly Sure[]
  secret: string | undefined
}

/** What the width of a band means, and what the key is. */
export const GuardrailFilterLegend = ({
  locale,
  sure,
  secret,
}: GuardrailFilterLegendProps) => (
  <div className='flex flex-wrap items-center gap-x-5 px-1 text-sm sm:px-0'>
    <p className='flex flex-wrap items-center gap-x-2.5'>
      <span>{GUARDRAIL_FILTER_TEXT.sure[locale]}</span>
      <span className='flex flex-wrap items-center gap-x-2.5'>
        {sure.map((item) => (
          <span key={item} className='inline-flex items-center gap-1'>
            <svg aria-hidden viewBox='0 -16 16 32' className='h-8 w-4'>
              <rect
                x={1}
                y={-BANDS[item] / 2}
                width={14}
                height={BANDS[item]}
                rx={5}
                strokeWidth={1.25}
                className='fill-signal/20 stroke-signal'
              />
              <path d='M1 0h14' className='stroke-signal stroke-3' />
            </svg>
            {SURE_NAMES[item][locale]}
          </span>
        ))}
      </span>
    </p>
    {secret ? (
      <p className='inline-flex items-center gap-1.5'>
        <svg aria-hidden viewBox='-12 -12 24 24' className='size-6 shrink-0'>
          <GuardrailFilterKey isTagged />
        </svg>
        {secret}
      </p>
    ) : null}
  </div>
)
