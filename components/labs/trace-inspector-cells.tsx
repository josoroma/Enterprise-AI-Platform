import { cn } from '@/lib/design/cn'
import { CELLS } from '@/lib/labs/trace-inspector/constants'
import type { Cell, Timing } from '@/lib/labs/trace-inspector/types'

type TraceInspectorCellsProps = { cells: Cell[]; fill: Timing['fill'] }

/** Places are shares of the width, so the marks end where the text does. */
export const TraceInspectorCells = ({
  cells,
  fill,
}: TraceInspectorCellsProps) => (
  <svg
    height={CELLS.rows * CELLS.height + (CELLS.rows - 1) * CELLS.gap}
    className='w-full overflow-visible'
  >
    {cells.map(({ x, y, isFilled, isOwn, turn }, index) => (
      <rect
        key={index}
        x={`${x}%`}
        y={y}
        width={`${CELLS.width}%`}
        height={CELLS.height}
        rx={1.5}
        style={{
          transitionDelay: isOwn
            ? `${fill.delay + turn * fill.duration}s`
            : '0s',
        }}
        className={cn(
          'transition-colors duration-200',
          isFilled
            ? 'fill-signal stroke-signal'
            : 'fill-transparent stroke-foreground/40',
        )}
      />
    ))}
  </svg>
)
