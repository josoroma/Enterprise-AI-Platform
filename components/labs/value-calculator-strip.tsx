import { FlagIcon } from '@/components/ui/flag-icon'
import { drawStrip } from '@/lib/labs/value-calculator/geometry'

type ValueCalculatorStripProps = { flag: number | null }

/** One cell for each month, dark until the setup is paid for. */
export const ValueCalculatorStrip = ({ flag }: ValueCalculatorStripProps) => {
  const strip = drawStrip(flag)
  return (
    <span aria-hidden className='relative block pt-6'>
      {strip.flag === null ? null : (
        <span
          style={{ left: `${strip.flag * 100}%` }}
          className='absolute top-0 transition-[left] duration-200 ease-out'
        >
          <FlagIcon className='-ml-1.5 size-6' />
        </span>
      )}
      <svg
        viewBox={`0 0 ${strip.months.length} 1`}
        preserveAspectRatio='none'
        className='block h-3 w-full'
      >
        {strip.months.map((isDark, month) => (
          <rect
            key={month}
            x={month + 0.1}
            width={0.8}
            height={1}
            className={isDark ? 'fill-foreground/70' : 'fill-foreground/15'}
          />
        ))}
      </svg>
    </span>
  )
}
