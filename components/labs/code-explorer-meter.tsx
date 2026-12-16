import { motion } from 'motion/react'

import { SECONDS, SMALL_TEXT } from '@/lib/labs/code-explorer/constants'
import { boxPath } from '@/lib/labs/code-explorer/drawing'
import type { Frame, Meter, SceneView } from '@/lib/labs/code-explorer/types'
import { STILL_TRANSITION } from '@/lib/labs/constants'

type CodeExplorerMeterProps = {
  frame: Frame
  meter: Meter
  scene: SceneView
}

/** The context. Its whole length is what opening every file would add. */
export const CodeExplorerMeter = ({
  frame,
  meter: { y, height, segments, limit, end },
  scene: { turn, still, tokens, limit: limitText, everything },
}: CodeExplorerMeterProps) => (
  <g>
    <text
      x={0}
      y={y - 9}
      fontSize={frame.fontSize + 1}
      className={`fill-foreground font-semibold ${SMALL_TEXT}`}
    >
      {tokens}
    </text>
    <rect
      x={0.5}
      y={y - 0.5}
      width={end - 1}
      height={height + 1}
      rx={4}
      className='fill-muted stroke-foreground/25'
    />
    {segments.map(({ id, x, width, isNew }) => (
      <motion.path
        key={isNew ? `${id}-${turn}` : id}
        initial={isNew ? { d: boxPath(x, y, 0, height) } : false}
        animate={{ d: boxPath(x, y, Math.max(width - 0.75, 1), height) }}
        transition={
          still
            ? STILL_TRANSITION
            : {
                duration: SECONDS.line,
                delay: SECONDS.sweep / 2 + SECONDS.drop,
                ease: 'easeOut',
              }
        }
        className='fill-signal'
      />
    ))}
    <path
      d={`M${limit} ${y - 5}V${y + height + 5}`}
      strokeWidth={2}
      className='stroke-foreground'
    />
    <text
      x={limit}
      y={y + height + 17}
      textAnchor='middle'
      fontSize={frame.fontSize}
      className={`fill-foreground ${SMALL_TEXT}`}
    >
      {limitText}
    </text>
    <text
      x={end}
      y={y + height + 17}
      textAnchor='end'
      fontSize={frame.fontSize}
      className={`fill-muted-foreground ${SMALL_TEXT}`}
    >
      {everything}
    </text>
  </g>
)
