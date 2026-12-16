import { MARK_PATHS, MARK_RADIUS } from '@/lib/labs/sorting-tray/constants'
import { cn } from '@/lib/design/cn'

type SortingTrayMarkProps = {
  tone: keyof typeof MARK_PATHS
  x: number
  y: number
}

/** A cross, or an arrow further in, on the edge of the last place tried. */
export const SortingTrayMark = ({ tone, x, y }: SortingTrayMarkProps) => (
  <g
    aria-hidden
    transform={`translate(${x} ${y})`}
    className='pointer-events-none'
  >
    <circle
      r={MARK_RADIUS}
      className={cn(
        'stroke-card stroke-2',
        tone === 'wrong' && 'fill-destructive',
        tone === 'deeper' && 'fill-signal',
      )}
    />
    <path
      d={MARK_PATHS[tone]}
      strokeLinecap='round'
      strokeLinejoin='round'
      className='fill-none stroke-background stroke-[2.25]'
    />
  </g>
)
