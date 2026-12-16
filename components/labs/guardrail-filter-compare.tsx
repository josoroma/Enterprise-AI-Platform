import { CaseStepper } from '@/components/labs/case-stepper'
import { GuardrailFilterAnswer } from '@/components/labs/guardrail-filter-answer'
import { GuardrailFilterVerdict } from '@/components/labs/guardrail-filter-verdict'
import type { Locale } from '@/lib/i18n/types'
import { GUARDRAIL_FILTER_TEXT } from '@/lib/labs/guardrail-filter/constants'
import type { CompareView, Verdict } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterCompareProps = {
  locale: Locale
  compare: CompareView
  onPersonChange: (id: string) => void
  onVerdictChange: (verdict: Verdict) => void
}

/** The same question from several people. The good answer stays in sight. */
export const GuardrailFilterCompare = ({
  locale,
  compare: { title, question, people, first, current, verdict, isRight },
  onPersonChange,
  onVerdictChange,
}: GuardrailFilterCompareProps) => (
  <div
    role='group'
    aria-label={title}
    className='@container -mx-5 grid grid-cols-[minmax(0,1fr)] gap-4 border-y px-5 py-5 sm:-mx-7 sm:px-7'
  >
    <div>
      <p className='font-semibold'>{title}</p>
      <p className='mt-1 text-pretty'>{question}</p>
    </div>
    {/* On a phone each name is right above its answer. A wide lab lists the
        names first and puts the two answers side by side. */}
    <div className='grid grid-cols-[minmax(0,1fr)] gap-4 @xl:grid-cols-2 @xl:gap-x-2'>
      <div className='order-2 @xl:order-1 @xl:col-span-2'>
        <CaseStepper
          locale={locale}
          label={GUARDRAIL_FILTER_TEXT.people[locale]}
          cases={people}
          value={current.id}
          onValueChange={onPersonChange}
        />
      </div>
      <GuardrailFilterAnswer
        answer={first}
        isCurrent={current.id === first.id}
        isNamed={false}
        className='order-1 @xl:order-2'
      />
      {current.id === first.id ? null : (
        <GuardrailFilterAnswer
          answer={current}
          isCurrent
          isNamed
          className='order-3'
        />
      )}
    </div>
    <GuardrailFilterVerdict
      locale={locale}
      verdict={verdict}
      isRight={isRight}
      onVerdictChange={onVerdictChange}
    />
  </div>
)
