import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { DECISION_PATH_TEXT } from '@/lib/labs/decision-path/constants'
import type { Duty } from '@/lib/labs/decision-path/types'

type DecisionPathDutiesProps = { duties: Duty[]; locale: Locale }

/** One layer for each duty, with the one this end adds at the bottom. */
export const DecisionPathDuties = ({
  duties,
  locale,
}: DecisionPathDutiesProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-2 px-2 sm:px-0'>
    <p className='text-sm font-medium'>
      {fillText(DECISION_PATH_TEXT.duties[locale], { count: duties.length })}
    </p>
    <ol className='overflow-hidden rounded-2xl border'>
      {duties.map(({ id, end, note, isNew }) => (
        <li
          key={id}
          className={cn(
            'grid gap-x-6 border-t px-4 py-2.5 leading-snug first:border-t-0 sm:grid-cols-[15rem_minmax(0,1fr)]',
            isNew ? 'border-l-4 border-l-signal bg-signal/8' : 'pl-5',
          )}
        >
          <span className='text-sm leading-snug'>{end}</span>
          <span className={cn('text-pretty', isNew && 'font-medium')}>
            {note}
          </span>
        </li>
      ))}
    </ol>
  </div>
)
