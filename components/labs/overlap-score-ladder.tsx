import { motion } from 'motion/react'

import { OverlapScoreWord } from '@/components/labs/overlap-score-word'
import { STILL_TRANSITION } from '@/lib/labs/constants'
import { THREAD_TRANSITION } from '@/lib/labs/overlap-score/constants'
import type { Ladder } from '@/lib/labs/overlap-score/types'

type OverlapScoreLadderProps = {
  ladder: Ladder
  picture: string
  /** A new summary brings its own words and threads. */
  summaryId: string
  isStill: boolean
}

export const OverlapScoreLadder = ({
  ladder: { frame, height, edges, heads, reference, summary, threads, sum },
  picture,
  summaryId,
  isStill,
}: OverlapScoreLadderProps) => (
  <svg
    role='img'
    aria-label={picture}
    viewBox={`0 0 ${frame.width} ${height}`}
    fontSize={frame.fontSize}
    className='block w-full'
  >
    <g className='fill-foreground font-medium'>
      <text x={edges.reference} y={frame.headBaseline} textAnchor='end'>
        {heads.reference}
      </text>
      <text x={edges.summary} y={frame.headBaseline}>
        {heads.summary}
      </text>
    </g>
    <g key={summaryId} className='fill-none stroke-signal stroke-[2.5]'>
      {threads.map(({ from, path, isDrawn }) => (
        <motion.path
          key={from}
          d={path}
          initial={false}
          animate={{ pathLength: isDrawn ? 1 : 0, opacity: isDrawn ? 1 : 0 }}
          transition={isStill ? STILL_TRANSITION : THREAD_TRANSITION}
        />
      ))}
    </g>
    <g className='font-mono'>
      {reference.map((tile) => (
        <OverlapScoreWord key={tile.index} tile={tile} frame={frame} />
      ))}
      {summary.map((tile) => (
        <OverlapScoreWord key={tile.index} tile={tile} frame={frame} />
      ))}
      <path
        d={`M${edges.reference} ${sum.y + 4}h${-frame.sumWidth}`}
        className='stroke-foreground stroke-[1.5]'
      />
      <text
        x={edges.reference}
        y={sum.y + 27}
        textAnchor='end'
        className='fill-foreground text-[20px] font-semibold'
      >
        {sum.count}
      </text>
      <text
        x={edges.reference}
        y={sum.y + 48}
        textAnchor='end'
        className='fill-signal font-medium'
      >
        {sum.score}
      </text>
    </g>
  </svg>
)
