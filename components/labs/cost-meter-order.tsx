import { motion, type Transition } from 'motion/react'

import { CostMeterClock } from '@/components/labs/cost-meter-clock'
import { CostMeterSample } from '@/components/labs/cost-meter-sample'
import { cn } from '@/lib/design/cn'
import type { OrderRow } from '@/lib/labs/cost-meter/types'

type CostMeterOrderProps = {
  title: string
  rows: OrderRow[]
  transition: Transition
}

/**
 * What each plan costs at the line. The cheapest is at the bottom, as in the
 * chart, and two rows change places when their lines cross. Each one starts with
 * a sample of its line, as wide for a long name as for a short one.
 */
export const CostMeterOrder = ({
  title,
  rows,
  transition,
}: CostMeterOrderProps) => {
  // Only a new order moves the rows, not what pushes the whole list down.
  const sequence = rows.map(({ id }) => id).join()
  return (
    // The box of the cheapest one stands out of the column, so every name and
    // price lines up with the text above and below the list.
    <div className='@[38rem]/lab:-mx-2.5'>
      <h4 className='px-2 pb-1 text-sm font-medium @[38rem]/lab:px-2.5'>
        {title}
      </h4>
      <ul className='grid grid-cols-[minmax(0,1fr)] gap-1 text-sm leading-snug'>
        {rows.map(
          ({ id, letter, dash, name, note, cost, tag, isCheapest, isLate }) => (
            <motion.li
              key={id}
              layout='position'
              layoutDependency={sequence}
              transition={transition}
              className={cn(
                'grid grid-cols-[3rem_minmax(0,1fr)] gap-x-2 rounded-xl border px-2 py-1 @[38rem]/lab:px-2.5 @[38rem]/lab:py-2',
                isCheapest
                  ? 'border-signal bg-signal/10'
                  : 'border-transparent',
              )}
            >
              <CostMeterSample
                letter={letter}
                dash={dash}
                isCheapest={isCheapest}
                isLate={isLate}
              />
              <span className='flex flex-wrap items-end gap-x-2 @[14rem]/lab:flex-nowrap'>
                <span className={isCheapest ? 'font-semibold' : 'font-medium'}>
                  {name}
                </span>
                <span
                  className={cn(
                    'ml-auto shrink-0 tabular-nums',
                    isCheapest && 'font-semibold',
                  )}
                >
                  {cost}
                </span>
              </span>
              {tag ? (
                <span className='col-start-2'>
                  {isLate ? (
                    <svg
                      aria-hidden
                      viewBox='-8 -8 16 16'
                      className='mr-1.5 inline-block size-4 align-[-0.2em]'
                    >
                      <CostMeterClock x={0} y={0} radius={6.5} />
                    </svg>
                  ) : null}
                  {tag}
                </span>
              ) : null}
              {isLate ? null : (
                <span
                  className={cn(
                    'col-start-2 hidden @[38rem]/lab:block',
                    !isCheapest && 'text-muted-foreground',
                  )}
                >
                  {note}
                </span>
              )}
            </motion.li>
          ),
        )}
      </ul>
    </div>
  )
}
