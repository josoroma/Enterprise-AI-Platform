import { CheckIcon } from '@/components/ui/check-icon'
import { CrossIcon } from '@/components/ui/cross-icon'
import { cn } from '@/lib/design/cn'
import { METER_SPAN } from '@/lib/labs/confidence-review/constants'
import type { MeterView } from '@/lib/labs/confidence-review/types'

/**
 * The hours each group takes, in a row up to the mark where they run out. The
 * words around it say the same, so the bar itself is not read aloud.
 */
export const ConfidenceReviewMeter = ({
  text,
  budget,
  parts,
  isOver,
  isCut,
  each,
}: MeterView) => {
  const Icon = isOver ? CrossIcon : CheckIcon
  return (
    <div className='mt-6 border-t pt-4'>
      <p className='flex items-start gap-2 font-medium'>
        <Icon
          className={cn(
            'mt-0.5 size-5 shrink-0',
            isOver ? 'text-destructive' : 'text-success',
          )}
        />
        {text}
      </p>
      <svg
        aria-hidden
        viewBox='0 0 100 10'
        preserveAspectRatio='none'
        className='mt-2 h-5 w-full overflow-visible'
      >
        <rect width={100} height={10} className='fill-foreground/7' />
        {parts.map(({ id, from, to, isOver: isPast }) => (
          <rect
            key={id}
            x={from * 100}
            width={(to - from) * 100}
            height={10}
            vectorEffect='non-scaling-stroke'
            strokeWidth={1.5}
            className={cn(
              'stroke-card',
              isPast ? 'fill-destructive' : 'fill-signal',
            )}
          />
        ))}
        {isCut ? (
          <path
            d='M95 11 96.5-1M97 11 98.5-1'
            vectorEffect='non-scaling-stroke'
            strokeWidth={3}
            className='stroke-card'
          />
        ) : null}
        <path
          d={`M${100 / METER_SPAN} -2V12`}
          vectorEffect='non-scaling-stroke'
          strokeWidth={2}
          className='stroke-foreground'
        />
      </svg>
      <div className='mt-1.5 grid gap-x-6 gap-y-1 text-sm'>
        <span aria-hidden className='justify-self-center'>
          {budget}
        </span>
        <ul className='flex flex-wrap gap-x-5 gap-y-1'>
          {each.map(({ id, name, hours }) => (
            <li key={id}>
              {name}: <span className='tabular-nums'>{hours}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
