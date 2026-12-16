import { RichText } from '@/components/lesson/rich-text'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamScenario as Scenario } from '@/lib/exam/types'
import type { Locale } from '@/lib/i18n/types'

type ExamScenarioProps = { scenario: Scenario; locale: Locale }

/** The situation that this question and the ones beside it share. */
export const ExamScenario = ({ scenario, locale }: ExamScenarioProps) => (
  <section
    aria-labelledby='exam-scenario'
    className='mb-8 max-w-[68ch] border-l-4 pl-5'
  >
    <h3 id='exam-scenario' className='font-semibold text-pretty'>
      <span className='block text-sm font-medium text-muted-foreground'>
        {EXAM_TEXT.scenario[locale]}
      </span>{' '}
      {scenario.title}
    </h3>
    <p className='mt-1.5 leading-relaxed text-pretty'>
      <RichText text={scenario.text} terms={[]} sources={[]} locale={locale} />
    </p>
  </section>
)
