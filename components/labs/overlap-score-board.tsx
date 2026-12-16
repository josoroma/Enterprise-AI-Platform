import { OverlapScoreDots } from '@/components/labs/overlap-score-dots'
import { OverlapScoreLines } from '@/components/labs/overlap-score-lines'
import { cn } from '@/lib/design/cn'
import { FONT_SIZE, TONES } from '@/lib/labs/overlap-score/constants'
import type { Board } from '@/lib/labs/overlap-score/types'

type OverlapScoreBoardProps = {
  board: Board
  isStill: boolean
  className: string
}

/** One vertical scale for each score, and a line for each summary. */
export const OverlapScoreBoard = ({
  board: { frame, tone, columns, groups, tracks },
  isStill,
  className,
}: OverlapScoreBoardProps) => (
  <svg
    viewBox={`0 0 ${frame.width} ${frame.height}`}
    fontSize={FONT_SIZE}
    textAnchor='middle'
    className={cn('w-full', className)}
  >
    {columns.map(({ id, x, head, value, isShown }) => (
      <g key={id}>
        <text
          x={x}
          y={frame.headBaseline}
          className='fill-foreground font-medium'
        >
          {head}
        </text>
        <text
          x={x}
          y={frame.valueBaseline}
          className={cn(
            'font-mono font-medium',
            isShown ? TONES[tone].number : 'fill-muted-foreground',
          )}
        >
          {value}
        </text>
        <path
          d={`M${x} ${frame.axisTop}V${frame.axisBottom}`}
          className={cn(
            'stroke-foreground/40 stroke-[1.5]',
            !isShown && '[stroke-dasharray:2_5]',
          )}
        />
      </g>
    ))}
    {groups.map(({ id, from, to, label, source }) => (
      <g key={id}>
        <path
          d={`M${from - 26} ${frame.bracket - 5}v5H${to + 26}v-5`}
          className='fill-none stroke-foreground/40 stroke-[1.5]'
        />
        <text
          x={(from + to) / 2}
          y={frame.groupBaseline}
          className='fill-foreground'
        >
          {label}
        </text>
        <text
          x={(from + to) / 2}
          y={frame.sourceBaseline}
          className='fill-muted-foreground'
        >
          {source}
        </text>
      </g>
    ))}
    <OverlapScoreLines tracks={tracks} isStill={isStill} />
    <OverlapScoreDots tracks={tracks} radius={frame.radius} isStill={isStill} />
  </svg>
)
