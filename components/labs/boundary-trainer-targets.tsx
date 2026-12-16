import type { KeyboardEvent, MouseEvent, PointerEvent } from 'react'

import type { Plot } from '@/lib/labs/boundary-trainer/types'
import { cn } from '@/lib/design/cn'

export type BoundaryTrainerTargetsProps = {
  label: string
  /** In the order of the arrow keys. */
  targets: { index: number; name: string }[]
  tabStop: number
  onChange: (index: number) => void
  onPlotClick: (event: MouseEvent<SVGSVGElement>, plot: Plot) => void
  onPlotPointerMove: (event: PointerEvent<SVGSVGElement>, plot: Plot) => void
  onPlotPointerLeave: (event: PointerEvent) => void
  onTargetFocus: (index: number) => void
  onTargetBlur: () => void
  onTargetKeyDown: (event: KeyboardEvent<SVGGElement>, index: number) => void
}

/**
 * The examples as buttons, over the drawing. Some are closer together than a
 * finger is wide, so the whole plot takes the tap and gives it to the nearest.
 * The buttons are for the keyboard and for screen readers.
 */
export const BoundaryTrainerTargets = ({
  plot,
  className,
  label,
  targets,
  tabStop,
  onChange,
  onPlotClick,
  onPlotPointerMove,
  onPlotPointerLeave,
  onTargetFocus,
  onTargetBlur,
  onTargetKeyDown,
}: BoundaryTrainerTargetsProps & { plot: Plot; className: string }) => (
  <svg
    role='toolbar'
    aria-label={label}
    viewBox={`0 0 ${plot.layout.width} ${plot.layout.height}`}
    className={cn(
      'absolute inset-0 size-full cursor-pointer touch-manipulation',
      className,
    )}
    onClick={(event) => onPlotClick(event, plot)}
    onPointerMove={(event) => onPlotPointerMove(event, plot)}
    onPointerLeave={onPlotPointerLeave}
  >
    {targets.map(({ index, name }) => {
      const mark = plot.marks.find(
        (item) => item.kind === 'example' && item.index === index,
      )
      return mark ? (
        <g
          key={index}
          role='button'
          aria-label={name}
          tabIndex={index === tabStop ? 0 : -1}
          transform={`translate(${mark.x} ${mark.y})`}
          className='group pointer-events-none outline-none'
          onClick={(event) => {
            event.stopPropagation()
            onChange(index)
          }}
          onFocus={() => onTargetFocus(index)}
          onBlur={onTargetBlur}
          onKeyDown={(event) => onTargetKeyDown(event, index)}
        >
          <circle r={plot.layout.reach} className='fill-none' />
          <circle
            r={plot.layout.radius + 7}
            className='fill-none stroke-signal stroke-[2.5] opacity-0 group-focus-visible:opacity-100'
          />
        </g>
      ) : null
    })}
  </svg>
)
