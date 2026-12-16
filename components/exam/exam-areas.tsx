import { BlueprintSource } from '@/components/course/blueprint-source'
import type { Course } from '@/lib/content/schema'
import { EXAM_TEXT } from '@/lib/exam/constants'
import type { ExamArea } from '@/lib/exam/types'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'

type ExamAreasProps = { course: Course; areas: ExamArea[]; locale: Locale }

/**
 * How many questions each area gets, beside the weight that decides it. With
 * large text the table scrolls inside its box, which the keyboard can reach.
 */
export const ExamAreas = ({ course, areas, locale }: ExamAreasProps) => (
  <section aria-labelledby='exam-areas-title'>
    <h3 id='exam-areas-title' className='text-xl font-semibold tracking-tight'>
      {EXAM_TEXT.areas[locale]}
    </h3>
    <div
      role='group'
      aria-labelledby='exam-areas-title'
      tabIndex={0}
      className='mt-4 overflow-x-auto rounded-sm'
    >
      <table className='w-full text-left leading-snug'>
        <thead className='text-sm text-muted-foreground'>
          <tr>
            <th scope='col' className='pb-2 font-medium'>
              {EXAM_TEXT.area[locale]}
            </th>
            <th scope='col' className='pb-2 pl-4 text-right font-medium'>
              {EXAM_TEXT.weight[locale]}
            </th>
            <th scope='col' className='pb-2 pl-4 text-right font-medium'>
              {EXAM_TEXT.questions[locale]}
            </th>
          </tr>
        </thead>
        <tbody>
          {areas.map((area) => (
            <tr key={area.id} className='border-t align-top'>
              <th scope='row' className='py-3 font-medium text-pretty'>
                {area.title}
              </th>
              <td className='py-3 pl-4 text-right tabular-nums'>
                {formatPercent(area.weight)}
              </td>
              <td className='py-3 pl-4 text-right font-semibold tabular-nums'>
                {area.total}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    <p className='mt-3 border-t pt-4 text-sm leading-relaxed text-muted-foreground'>
      <BlueprintSource course={course} locale={locale} />
    </p>
  </section>
)
