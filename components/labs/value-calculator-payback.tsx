import { ValueCalculatorStrip } from '@/components/labs/value-calculator-strip'
import type { Locale } from '@/lib/i18n/types'
import { VALUE_CALCULATOR_TEXT } from '@/lib/labs/value-calculator/constants'
import type { PaybackView } from '@/lib/labs/value-calculator/types'

type ValueCalculatorPaybackProps = { locale: Locale; payback: PaybackView }

/** The last line is the end of the strips, so the rows share its columns. */
export const ValueCalculatorPayback = ({
  locale,
  payback: { help, rows, end },
}: ValueCalculatorPaybackProps) => (
  <div className='grid grid-cols-[minmax(0,1fr)] gap-3 border-t pt-5 text-sm'>
    <div className='grid gap-1'>
      <p className='font-medium'>{VALUE_CALCULATOR_TEXT.payback[locale]}</p>
      <p className='max-w-[68ch] leading-relaxed text-pretty text-muted-foreground'>
        {help}
      </p>
    </div>
    <div className='grid grid-cols-[32%_minmax(0,1fr)_auto] gap-x-3 leading-tight @max-[14rem]:grid-cols-[minmax(0,1fr)_auto] @xl:grid-cols-[25%_minmax(0,1fr)_auto]'>
      <dl className='col-span-full grid grid-cols-subgrid items-end gap-y-3'>
        {rows.map(({ id, name, setup, time, flag }) => (
          <div
            key={id}
            className='col-span-full grid grid-cols-subgrid items-end'
          >
            <dt className='@max-[14rem]:col-span-full'>
              <span className='block font-medium'>{name}</span>
              <span className='text-muted-foreground'>{setup}</span>
            </dt>
            <dd className='col-span-2 grid grid-cols-subgrid items-end font-medium tabular-nums'>
              <ValueCalculatorStrip flag={flag} />
              {time}
            </dd>
          </div>
        ))}
      </dl>
      <p
        aria-hidden
        className='col-start-2 mt-1.5 text-right text-xs text-muted-foreground @max-[14rem]:col-start-1'
      >
        {end}
      </p>
    </div>
  </div>
)
