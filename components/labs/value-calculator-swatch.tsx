import { PART_STYLES } from '@/lib/labs/value-calculator/constants'
import type { PartId } from '@/lib/labs/value-calculator/types'

type ValueCalculatorSwatchProps = { id: PartId | 'average' }

/** An SVG like the drawing, because a contrast theme removes backgrounds. */
export const ValueCalculatorSwatch = ({ id }: ValueCalculatorSwatchProps) => (
  <svg aria-hidden viewBox='0 0 12 12' className='size-3 shrink-0'>
    {id === 'average' ? (
      <path
        d='M0 6H12'
        strokeWidth={2}
        strokeDasharray='5 2'
        className='stroke-foreground'
      />
    ) : (
      <rect width={12} height={12} rx={2} className={PART_STYLES[id]} />
    )}
  </svg>
)
