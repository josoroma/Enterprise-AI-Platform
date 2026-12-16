import { cn } from '@/lib/design/cn'
import { DOT_RADIUS } from '@/lib/labs/curve-fitter/constants'

type CurveFitterDotProps = { kind: 'known' | 'fresh' }

/** The mark of each set of points, as it looks in both drawings. */
export const CurveFitterDot = ({ kind }: CurveFitterDotProps) => (
  <svg
    aria-hidden
    viewBox='-7 -7 14 14'
    className='size-[0.9em] shrink-0 translate-y-[0.08em]'
  >
    <circle
      r={DOT_RADIUS}
      className={cn(
        'stroke-foreground stroke-2',
        kind === 'known' ? 'fill-foreground' : 'fill-card',
      )}
    />
  </svg>
)
