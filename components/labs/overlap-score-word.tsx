import { cn } from '@/lib/design/cn'
import { TILE_LOOKS } from '@/lib/labs/overlap-score/constants'
import type { LadderFrame, Tile } from '@/lib/labs/overlap-score/types'

type OverlapScoreWordProps = { tile: Tile; frame: LadderFrame }

export const OverlapScoreWord = ({
  tile: { text, x, y, width, look },
  frame,
}: OverlapScoreWordProps) => (
  <g>
    <rect
      x={x}
      y={y}
      width={width}
      height={frame.tileHeight}
      rx={5}
      strokeWidth={1.25}
      className={cn('transition-colors duration-200', TILE_LOOKS[look])}
    />
    <text
      x={x + width / 2}
      y={y + frame.tileHeight / 2}
      dy='0.33em'
      textAnchor='middle'
      className='fill-foreground'
    >
      {text}
    </text>
  </g>
)
