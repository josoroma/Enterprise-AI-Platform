import styles from '@/components/labs/review-passes-drawing.module.css'
import { cn } from '@/lib/design/cn'
import { SIZE, SMALL_TEXT } from '@/lib/labs/review-passes/constants'
import type { PassView } from '@/lib/labs/review-passes/types'

/** One pass, as tall as what it reads. */
export const ReviewPassesPass = ({
  number,
  side,
  top,
  height,
  at,
  takes,
}: PassView) => {
  const x = SIZE.pass[side]
  return (
    <g>
      <rect
        x={x}
        y={top}
        width={SIZE.pass.width}
        height={height}
        rx={9}
        className={cn(
          'fill-signal/15 stroke-signal',
          at !== null && styles.reads,
        )}
        style={
          at === null
            ? undefined
            : { animationDelay: `${at}s`, animationDuration: `${takes}s` }
        }
      />
      <text
        x={x + SIZE.pass.width / 2}
        y={top + height / 2}
        textAnchor='middle'
        dominantBaseline='central'
        className={cn(
          'fill-foreground font-mono text-[12px] font-medium',
          SMALL_TEXT,
          at !== null && styles.lights,
        )}
        style={at === null ? undefined : { animationDelay: `${at}s` }}
      >
        {number}
      </text>
    </g>
  )
}
