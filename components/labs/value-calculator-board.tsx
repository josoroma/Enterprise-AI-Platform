import type { CSSProperties } from 'react'

import { ValueCalculatorPlot } from '@/components/labs/value-calculator-plot'
import { ValueCalculatorTable } from '@/components/labs/value-calculator-table'
import type { Locale } from '@/lib/i18n/types'
import { VALUE_CALCULATOR_TEXT } from '@/lib/labs/value-calculator/constants'
import type { BoardView } from '@/lib/labs/value-calculator/types'

type ValueCalculatorBoardProps = { locale: Locale; board: BoardView }

/**
 * The options drawn over their own column of the table. `--labels` is the share
 * of the first column, the one `FRAMES` has for each drawing.
 */
export const ValueCalculatorBoard = ({
  locale,
  board: { howToRead, picture, narrow, wide, names, best, rows },
}: ValueCalculatorBoardProps) => (
  <div className='@container grid grid-cols-[minmax(0,1fr)] gap-4'>
    <p className='max-w-[68ch] px-2 text-sm leading-relaxed text-pretty text-muted-foreground sm:px-0'>
      {howToRead}
    </p>
    <div
      style={{ '--at': best, '--options': names.length } as CSSProperties}
      className='relative mx-auto w-full max-w-sm [--labels:34%] [--pitch:calc((100%-var(--labels))/var(--options))] @min-[40rem]:max-w-none @min-[40rem]:[--labels:25%]'
    >
      <div
        aria-hidden
        className='absolute inset-y-0 left-[calc(var(--labels)+var(--at)*var(--pitch))] w-(--pitch) rounded-xl border border-foreground/50 bg-foreground/4 transition-[left] duration-200 ease-out'
      >
        <p className='-m-px rounded-t-xl border border-transparent bg-foreground py-px text-center text-[min(0.75rem,max(12px,4.2cqi))] leading-tight font-medium wrap-normal text-background @max-[14rem]:text-[4.8cqi]'>
          {VALUE_CALCULATOR_TEXT.cheapest[locale]}
        </p>
      </div>
      {/* CSS picks the layout, so the static page is right before any script.
          In a narrow box the mark takes two lines, and they need room. */}
      <div
        role='img'
        aria-label={picture}
        className='relative @max-[17.5rem]:pt-4'
      >
        <ValueCalculatorPlot
          plot={narrow}
          className='block @min-[40rem]:hidden'
        />
        <ValueCalculatorPlot
          plot={wide}
          className='hidden @min-[40rem]:block'
        />
      </div>
      <ValueCalculatorTable locale={locale} names={names} rows={rows} />
    </div>
  </div>
)
