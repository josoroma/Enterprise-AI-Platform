import type { OrderRow } from '@/lib/labs/cost-meter/types'

type CostMeterNotesProps = { title: string; rows: OrderRow[] }

/** On a phone, what each plan is stays one tap away from its price. */
export const CostMeterNotes = ({ title, rows }: CostMeterNotesProps) => (
  <details className='text-sm leading-snug'>
    <summary className='min-h-11 w-fit cursor-pointer py-3 font-medium text-signal'>
      {title}
    </summary>
    <dl className='grid gap-2.5 pb-2'>
      {rows
        .toSorted((a, b) => a.letter.localeCompare(b.letter))
        .map(({ id, letter, name, note }) => (
          <div key={id}>
            <dt className='font-medium'>
              {letter}. {name}
            </dt>
            <dd>{note}</dd>
          </div>
        ))}
    </dl>
  </details>
)
