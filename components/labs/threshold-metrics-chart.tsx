import { motion, type Transition } from 'motion/react'

import { ThresholdMetricsBoxName } from '@/components/labs/threshold-metrics-box-name'
import { ThresholdMetricsMark } from '@/components/labs/threshold-metrics-mark'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { THRESHOLD_METRICS_TEXT } from '@/lib/labs/threshold-metrics/constants'
import type { BoxView, Plan } from '@/lib/labs/threshold-metrics/types'
import { drawLine, waitForLine } from '@/lib/labs/threshold-metrics/utils'

type ThresholdMetricsChartProps = {
  locale: Locale
  plan: Plan
  boxes: BoxView[]
  threshold: string
  tenths: number
  from: number | null
  transition: Transition
  still: boolean
  className?: string
}

export const ThresholdMetricsChart = ({
  locale,
  plan,
  boxes,
  threshold,
  tenths,
  from,
  transition,
  still,
  className,
}: ThresholdMetricsChartProps) => {
  const { frame, height, axis, ruler, ends, marks } = plan
  const line = drawLine(plan, tenths)
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      fontSize={frame.fontSize}
      className={cn('h-auto w-full overflow-visible select-none', className)}
    >
      {boxes.map(({ id, isRight }) => (
        <motion.path
          key={id}
          initial={false}
          animate={{ d: line.boxes[id] }}
          transition={transition}
          className={
            isRight
              ? 'fill-foreground/5 stroke-foreground/10'
              : 'fill-destructive/10 stroke-destructive/25'
          }
        />
      ))}
      <path d={ruler} className='fill-none stroke-foreground/50' />
      <g className='fill-foreground'>
        <text x={ends.zero} y={axis + 5} textAnchor='end'>
          0
        </text>
        <text x={ends.one} y={axis + 5}>
          1
        </text>
      </g>
      {marks.map(({ isHit, tenth, path }) => (
        <ThresholdMetricsMark
          key={`${isHit}-${tenth}`}
          path={path}
          isHit={isHit}
          isAlert={tenth >= tenths}
          half={(isHit ? frame.hit : frame.other).half}
          wait={still ? 0 : waitForLine(tenth, { tenths, from })}
        />
      ))}
      {boxes.map((box) => (
        <ThresholdMetricsBoxName key={box.id} box={box} plan={plan} />
      ))}
      <motion.path
        initial={false}
        animate={{ d: line.path }}
        transition={transition}
        strokeWidth={2.5}
        strokeLinecap='round'
        className='fill-none stroke-signal'
      />
      <motion.g
        initial={false}
        animate={{ x: line.signpost }}
        transition={transition}
        className='fill-foreground'
      >
        <text x={-9} y={frame.fontSize} textAnchor='end'>
          ← {THRESHOLD_METRICS_TEXT.noAlert[locale]}
        </text>
        <text x={9} y={frame.fontSize}>
          {THRESHOLD_METRICS_TEXT.alert[locale]} →
        </text>
      </motion.g>
      <motion.g
        initial={false}
        animate={{ x: line.handle }}
        transition={transition}
      >
        <rect
          x={-frame.handle.width / 2}
          y={axis - frame.handle.height / 2}
          width={frame.handle.width}
          height={frame.handle.height}
          rx={frame.handle.height / 2}
          className='fill-signal'
        />
        <rect
          x={-frame.handle.width / 2 - 4}
          y={axis - frame.handle.height / 2 - 4}
          width={frame.handle.width + 8}
          height={frame.handle.height + 8}
          rx={frame.handle.height / 2 + 4}
          strokeWidth={2}
          className='fill-none group-has-[[role=slider]:focus-visible]/drawing:stroke-signal'
        />
        <text
          y={axis + frame.fontSize * 0.35}
          textAnchor='middle'
          className='fill-background font-semibold'
        >
          {THRESHOLD_METRICS_TEXT.threshold[locale]} {threshold}
        </text>
      </motion.g>
    </svg>
  )
}
