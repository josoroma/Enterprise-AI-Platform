import type { Locale } from '@/lib/i18n/types'
import { DECISION_EXPLAINER_TEXT } from '@/lib/labs/decision-explainer/constants'
import type { FixedView } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerFixedProps = { locale: Locale; facts: FixedView[] }

export const DecisionExplainerFixed = ({
  locale,
  facts,
}: DecisionExplainerFixedProps) => (
  <div className='text-sm leading-relaxed'>
    <p className='font-medium'>{DECISION_EXPLAINER_TEXT.fixed[locale]}</p>
    <dl className='mt-1.5 grid gap-x-12 gap-y-1.5 @xl:grid-cols-2'>
      {facts.map(({ id, label, value, note }) => (
        <div key={id} className='flex flex-wrap justify-between gap-x-4'>
          <dt>{label}</dt>
          <dd className='ml-auto tabular-nums'>{value}</dd>
          {note ? (
            <dd className='basis-full text-pretty text-muted-foreground'>
              {note}
            </dd>
          ) : null}
        </div>
      ))}
    </dl>
  </div>
)
