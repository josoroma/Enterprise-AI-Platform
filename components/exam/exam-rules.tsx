import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamPaper } from '@/lib/exam/types'
import { formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'

type ExamRulesProps = {
  paper: Pick<ExamPaper, 'minutes' | 'length' | 'scenarios' | 'questions'>
  locale: Locale
}

/** What holds for the practice exam of any course, with this one's numbers. */
export const ExamRules = ({ paper, locale }: ExamRulesProps) => {
  const { questions, length, scenarios } = paper
  const single = questions.filter(({ type }) => type === 'single').length
  const multiple = questions.length - single
  const rules = [
    EXAM_TEXT.ruleOriginal[locale],
    EXAM_TEXT.ruleWeights[locale],
    ...(scenarios.length > 0
      ? [fillText(EXAM_TEXT.ruleScenarios[locale], { count: scenarios.length })]
      : []),
    ...(length < questions.length
      ? [
          fillText(EXAM_TEXT.ruleBank[locale], {
            total: length,
            bank: questions.length,
          }),
        ]
      : []),
    ...(single === 0 ? [EXAM_TEXT.ruleAllMultiple[locale]] : []),
    ...(multiple === 0 ? [EXAM_TEXT.ruleAllSingle[locale]] : []),
    ...(single > 0 && multiple > 0
      ? [
          length < questions.length
            ? EXAM_TEXT.ruleBothTypes[locale]
            : fillText(EXAM_TEXT.ruleTypes[locale], { single, multiple }),
        ]
      : []),
    ...(multiple > 0 ? [EXAM_TEXT.ruleExactSet[locale]] : []),
    EXAM_TEXT.ruleNoPenalty[locale],
    fillText(EXAM_TEXT.ruleTime[locale], {
      time: formatTime(paper.minutes, 'minute', locale),
    }),
    EXAM_TEXT.ruleCount[locale],
    EXAM_TEXT.ruleScore[locale],
    EXAM_TEXT.ruleSaved[locale],
  ]
  return (
    <>
      <p className='mt-4 max-w-[62ch] text-lg leading-relaxed text-pretty'>
        {fillText(EXAM_TEXT.lead[locale], { total: length })}
      </p>
      <ul className='mt-5 grid max-w-[62ch] list-disc gap-3 pl-5 leading-relaxed marker:text-muted-foreground'>
        {rules.map((rule) => (
          <li key={rule} className='pl-1 text-pretty'>
            {rule}
          </li>
        ))}
      </ul>
    </>
  )
}
