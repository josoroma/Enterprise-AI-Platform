import { cn } from '@/lib/design/cn'
import {
  SHAPE_LOOKS,
  VERDICT_LOOKS,
} from '@/lib/labs/dataset-curator/constants'
import { bubblePath } from '@/lib/labs/dataset-curator/geometry'
import type { Answer, Frame } from '@/lib/labs/dataset-curator/types'

type DatasetCuratorBubbleProps = {
  answer: Answer
  frame: Frame
  /** It was something else before the last training. */
  isChanged: boolean
}

/** An answer: the shape of the examples that won, and whether it is right. */
export const DatasetCuratorBubble = ({
  answer: { shape, verdict },
  frame,
  isChanged,
}: DatasetCuratorBubbleProps) => {
  const { width, height, tail, inset } = frame.bubble
  const { path, bubble, mark } = VERDICT_LOOKS[verdict]
  const y = inset + tail + height / 2
  const radius = 7
  const look = shape ? SHAPE_LOOKS[shape] : null
  return (
    <>
      <path
        d={bubblePath(frame)}
        strokeWidth={2}
        strokeLinejoin='round'
        className={bubble}
      />
      {look ? (
        <rect
          x={-radius}
          y={-radius}
          width={2 * radius}
          height={2 * radius}
          rx={look.corner * radius}
          transform={`translate(-11 ${y}) rotate(${look.rotate}) scale(${look.scale})`}
          className='fill-signal'
        />
      ) : null}
      <path
        d={path}
        transform={`translate(${look ? 10 : 0} ${y})`}
        strokeWidth={2.75}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn('fill-none', mark)}
      />
      {isChanged ? (
        <circle
          cx={width / 2 - 3}
          cy={inset + tail + 3}
          r={5}
          className='fill-signal stroke-card stroke-2'
        />
      ) : null}
    </>
  )
}
