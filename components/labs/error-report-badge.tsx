import { cn } from '@/lib/design/cn'
import { TONES } from '@/lib/labs/error-report/constants'
import type { Tone } from '@/lib/labs/error-report/types'

type ErrorReportBadgeProps = { x: number; y: number; tone: Tone }

/** How it went: a check, a dash or a cross on a disk. */
export const ErrorReportBadge = ({ x, y, tone }: ErrorReportBadgeProps) => (
  <g transform={`translate(${x} ${y})`}>
    <g className='origin-center animate-pop [transform-box:fill-box]'>
      <circle
        r={8}
        strokeWidth={2}
        className={cn('stroke-card', TONES[tone].fill)}
      />
      <path
        d={TONES[tone].mark}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        className='fill-none stroke-background'
      />
    </g>
  </g>
)
