import { cn } from '@/lib/design/cn'
import { HISTORY } from '@/lib/labs/boundary-trainer/constants'
import type { History } from '@/lib/labs/boundary-trainer/types'

type BoundaryTrainerHistoryProps = { title: string; history: History }

/** A bar for each step the line has taken, and a place for those to come. */
export const BoundaryTrainerHistory = ({
  title,
  history: { bars, total, description },
}: BoundaryTrainerHistoryProps) => {
  const width = bars.length * HISTORY.pitch
  return (
    <div className='@container grid gap-2'>
      <p className='text-sm'>{title}</p>
      <svg
        role='img'
        aria-label={description}
        viewBox={`-26 -10 ${width + 34} ${HISTORY.height + 32}`}
        className='block h-auto w-full text-[18.5px] @min-[18rem]:text-[13px]'
      >
        <path
          d={`M0 0H${width}`}
          className='stroke-foreground/30 [stroke-dasharray:3_3]'
        />
        <text x={-5} y={5} textAnchor='end' className='fill-muted-foreground'>
          {total}
        </text>
        {bars.map(({ step, x, y, height, when }) => (
          <rect
            key={step}
            x={x}
            y={y}
            width={HISTORY.bar}
            height={height}
            rx={1}
            className={cn(
              when === 'now'
                ? 'fill-signal'
                : when === 'before'
                  ? 'fill-signal/45'
                  : 'fill-foreground/25',
            )}
          />
        ))}
        {bars
          .filter(({ step }) => step % 10 === 0)
          .map(({ step, x }) => (
            <text
              key={step}
              x={x + HISTORY.bar / 2}
              y={HISTORY.height + 18}
              textAnchor='middle'
              className='fill-muted-foreground'
            >
              {step}
            </text>
          ))}
      </svg>
    </div>
  )
}
