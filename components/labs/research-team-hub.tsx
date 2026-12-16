import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/research-team/constants'
import type { Board, TeamDrawing } from '@/lib/labs/research-team/types'

type ResearchTeamHubProps = {
  board: Board
  name: string
  drawing: Pick<TeamDrawing, 'done' | 'cost' | 'trip'>
}

/** The coordinator, between what the report has and what it has cost. */
export const ResearchTeamHub = ({
  board: { hub, done, cost, fontSize },
  name,
  drawing,
}: ResearchTeamHubProps) => {
  const isWriting = drawing.trip?.kind === 'write'
  const wave = 14 * (drawing.trip?.at ?? 0)
  const box = {
    x: hub.x - hub.width / 2,
    y: hub.y - hub.height / 2,
    width: hub.width,
    height: hub.height,
    rx: hub.height / 2,
  }
  return (
    <>
      {isWriting ? (
        <rect
          x={box.x - wave}
          y={box.y - wave}
          width={box.width + 2 * wave}
          height={box.height + 2 * wave}
          rx={box.rx + wave}
          opacity={1 - (drawing.trip?.at ?? 0)}
          className='fill-signal/15 stroke-signal'
        />
      ) : null}
      <rect {...box} className='fill-foreground' />
      <text
        x={hub.x}
        y={hub.y}
        dy='0.36em'
        textAnchor='middle'
        fontSize={fontSize + 1}
        className={cn('fill-background font-semibold', SMALL_TEXT)}
      >
        {name}
      </text>
      {[
        { place: done, ...drawing.done },
        { place: cost, ...drawing.cost },
      ].map(({ place, value, label }) => (
        <g key={place.y + place.x} textAnchor={place.anchor}>
          <text
            x={place.x}
            y={place.y}
            fontSize={place.fontSize}
            className='fill-foreground font-semibold tabular-nums'
          >
            {value}
          </text>
          <text
            x={place.x}
            y={place.y + place.line}
            fontSize={fontSize}
            className={cn('fill-muted-foreground', SMALL_TEXT)}
          >
            {label}
          </text>
        </g>
      ))}
    </>
  )
}
