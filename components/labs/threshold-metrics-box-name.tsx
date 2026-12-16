import { ThresholdMetricsMark } from '@/components/labs/threshold-metrics-mark'
import { KEY_SIZE } from '@/lib/labs/threshold-metrics/constants'
import type { BoxView, Plan } from '@/lib/labs/threshold-metrics/types'
import { placeName } from '@/lib/labs/threshold-metrics/utils'

type ThresholdMetricsBoxNameProps = { box: BoxView; plan: Plan }

/** How many cases a box has, what it is called and the mark of its cases. */
export const ThresholdMetricsBoxName = ({
  box: { id, isRight, isHit, isAlert, count, note, name },
  plan,
}: ThresholdMetricsBoxNameProps) => {
  const { frame, words } = plan
  const { corner, countY, noteX, nameY, wordsY, textX, iconY, mark } =
    placeName(plan, id, count)
  return (
    <g className='fill-foreground' fontSize={frame.fontSize}>
      <text
        x={corner.x}
        y={countY}
        fontSize={frame.countSize}
        className='font-mono font-semibold'
      >
        {count}
      </text>
      {note === null ? null : (
        <text x={noteX} y={countY}>
          {note}
        </text>
      )}
      <path
        d={
          isRight
            ? `M${corner.x} ${iconY}l3.5 3.5l6-7`
            : `M${corner.x + 1} ${iconY - 3.5}l7 7m0-7l-7 7`
        }
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={
          isRight ? 'fill-none stroke-success' : 'fill-none stroke-destructive'
        }
      />
      <text x={textX} y={nameY} className='font-semibold'>
        {name}
      </text>
      <ThresholdMetricsMark
        path={mark}
        isHit={isHit}
        isAlert={isAlert}
        half={isHit ? KEY_SIZE.hit : KEY_SIZE.other}
      />
      {words[isHit ? 'hit' : 'other'].map((line, index) => (
        <text key={line} x={textX} y={wordsY + index * frame.lineHeight}>
          {line}
        </text>
      ))}
    </g>
  )
}
