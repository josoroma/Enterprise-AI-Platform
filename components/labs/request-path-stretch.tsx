import { cn } from '@/lib/design/cn'
import type { Surface } from '@/lib/labs/request-path/types'

type RequestPathStretchProps = {
  surface: Surface
  /** Across, in units. */
  road: number
  /** Along. On a phone, all of its box. */
  length: number | '100%'
  isDown: boolean
}

/** A part of the road that differs: open to anyone (dashed) or between walls. */
export const RequestPathStretch = ({
  surface,
  road,
  length,
  isDown,
}: RequestPathStretchProps) =>
  surface === 'plain' ? null : (
    <g>
      {/* One unit wider, to cover the border of the road below it. */}
      <rect
        {...(isDown
          ? { x: -1, width: road + 2, height: length }
          : { y: -1, width: length, height: road + 2 })}
        className='fill-card'
      />
      {surface === 'walled' ? (
        <rect
          {...(isDown
            ? { width: road, height: length }
            : { width: length, height: road })}
          className='fill-signal/12'
        />
      ) : null}
      {[0, road].map((side) => (
        <line
          key={side}
          {...(isDown
            ? { x1: side, x2: side, y2: length }
            : { x2: length, y1: side, y2: side })}
          className={cn(
            surface === 'open'
              ? 'stroke-foreground/70 stroke-[1.5] [stroke-dasharray:3_5]'
              : 'stroke-signal stroke-[3.5]',
          )}
        />
      ))}
    </g>
  )
