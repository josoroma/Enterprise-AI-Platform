import { ValueCalculatorSwatch } from '@/components/labs/value-calculator-swatch'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { VALUE_CALCULATOR_TEXT } from '@/lib/labs/value-calculator/constants'
import type { BoardView } from '@/lib/labs/value-calculator/types'

type ValueCalculatorTableProps = Pick<BoardView, 'names' | 'rows'> & {
  locale: Locale
}

/**
 * Each option has its numbers under its drawing. With large text on a phone,
 * the name of a row goes on a line of its own and the numbers grow as far as
 * their column allows.
 */
export const ValueCalculatorTable = ({
  locale,
  names,
  rows,
}: ValueCalculatorTableProps) => (
  <table className='relative w-full table-fixed text-center text-sm leading-tight tabular-nums @max-[14rem]:block'>
    <thead className='@max-[14rem]:block'>
      <tr className='align-top @max-[14rem]:flex @max-[14rem]:flex-wrap'>
        <td className='w-(--labels) pt-2 pr-2 text-left text-muted-foreground @max-[14rem]:w-full'>
          {VALUE_CALCULATOR_TEXT.inDollars[locale]}
        </td>
        {names.map(({ id, name }) => (
          <th
            key={id}
            scope='col'
            className='px-0.5 pt-2 pb-1 font-semibold @max-[14rem]:w-(--pitch) @max-[14rem]:text-[min(0.875rem,5.6cqi)] @max-[14rem]:first-of-type:ml-(--labels)'
          >
            {name}
          </th>
        ))}
      </tr>
    </thead>
    <tbody className='@max-[14rem]:block'>
      {rows.map(({ id, name, values }) => (
        <tr
          key={id}
          className={cn(
            '@max-[14rem]:flex @max-[14rem]:flex-wrap',
            id === 'total' &&
              'border-t border-foreground/30 text-base font-semibold',
          )}
        >
          <th
            scope='row'
            className={cn(
              'py-1 text-left text-sm @max-[14rem]:w-full',
              id === 'total' ? 'font-semibold' : 'font-normal',
            )}
          >
            <span className='flex items-center gap-1'>
              {id === 'total' ? null : <ValueCalculatorSwatch id={id} />}
              {name}
            </span>
          </th>
          {values.map((value, index) => (
            <td
              key={names[index]?.id}
              className='px-0.5 py-1 @max-[14rem]:w-(--pitch) @max-[14rem]:pt-0 @max-[14rem]:text-[min(1rem,6cqi)] @max-[14rem]:first-of-type:ml-(--labels)'
            >
              {value}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
)
