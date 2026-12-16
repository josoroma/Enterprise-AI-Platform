import { ToolCheckpointCode } from '@/components/labs/tool-checkpoint-code'
import { ToolCheckpointText } from '@/components/labs/tool-checkpoint-text'
import { cn } from '@/lib/design/cn'
import { listSeats } from '@/lib/labs/tool-checkpoint/journey'
import type { Frame, Scene } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointRoadProps = {
  frame: Frame
  claude: string
  scene: Pick<Scene, 'tool' | 'lane' | 'next'>
}

/**
 * The road from Claude to Claude, with the tool across it. The way back exists
 * only while a check can block a call. Each road is drawn twice, its edge and
 * then its surface, so one opens into the other.
 */
export const ToolCheckpointRoad = ({
  frame,
  claude,
  scene: { tool, lane, next },
}: ToolCheckpointRoadProps) => {
  const { road, start, end } = frame
  const ways = [
    ...(lane ? [frame.lane.path] : []),
    ...(next
      ? [`M${frame.tray.link[0].join(' ')}L${frame.tray.link[1].join(' ')}`]
      : []),
  ]
  return (
    <g>
      {[
        {
          key: 'edge',
          extra: 2,
          look: 'fill-foreground/30 stroke-foreground/30',
        },
        { key: 'surface', extra: 0, look: 'fill-secondary stroke-secondary' },
      ].map(({ key, extra, look }) => (
        <g key={key} className={look}>
          <rect
            x={road.x - extra / 2}
            y={road.y - extra / 2}
            width={road.width + extra}
            height={road.height + extra}
            stroke='none'
          />
          {ways.map((way) => (
            <path
              key={way}
              d={way}
              fill='none'
              strokeWidth={frame.lane.width + extra}
              strokeLinejoin='round'
            />
          ))}
        </g>
      ))}
      {[start, end].map(({ name, center, ...box }) => (
        <g key={center.join()}>
          <rect
            {...box}
            rx={12}
            strokeWidth={1.75}
            className='fill-card stroke-foreground'
          />
          <ToolCheckpointText at={name} look='title'>
            {claude}
          </ToolCheckpointText>
          {listSeats(frame, center).map(([x, y]) => (
            <circle
              key={`${x} ${y}`}
              cx={x}
              cy={y}
              r={1.25}
              className='fill-foreground/30'
            />
          ))}
        </g>
      ))}
      <rect
        x={frame.tool.x}
        y={frame.tool.y}
        width={frame.tool.width}
        height={frame.tool.height}
        rx={8}
        strokeWidth={1.75}
        className='fill-card stroke-foreground'
      />
      <ToolCheckpointCode
        x={frame.tool.x + frame.tool.width / 2}
        y={frame.tool.y + frame.tool.height / 2}
      />
      <ToolCheckpointText
        at={frame.tool.name}
        look={tool.isCode ? 'code' : 'title'}
      >
        {tool.name}
      </ToolCheckpointText>
      {tool.note ? (
        <ToolCheckpointText at={frame.tool.note} look='bad'>
          {tool.note}
        </ToolCheckpointText>
      ) : null}
      {lane ? (
        <g transform={`translate(${frame.lane.bubble.join(' ')})`}>
          {/* It grows here, inside, or the place would be scaled as well. */}
          <g className='origin-center animate-pop [transform-box:fill-box]'>
            <rect
              x={-8}
              y={-6}
              width={16}
              height={12}
              rx={2.5}
              strokeWidth={1.5}
              className={cn(
                'fill-card',
                lane === 'clear' ? 'stroke-signal' : 'stroke-destructive',
              )}
            />
            <path
              d={lane === 'clear' ? 'M-4.5-1.8h9M-4.5 1.8h6' : 'M-2 0h4'}
              strokeWidth={1.75}
              strokeLinecap='round'
              className={
                lane === 'clear' ? 'stroke-signal' : 'stroke-destructive'
              }
            />
          </g>
        </g>
      ) : null}
      {next ? (
        <g>
          <rect
            x={frame.tray.x}
            y={frame.tray.y}
            width={frame.tray.width}
            height={frame.tray.height}
            rx={8}
            strokeWidth={1.75}
            className='fill-card stroke-foreground'
          />
          {next.comesBack ? (
            <ToolCheckpointCode
              x={frame.tray.x + frame.tray.width / 2}
              y={frame.tray.y + frame.tray.height / 2}
            />
          ) : null}
          <ToolCheckpointText at={frame.tray.name} look='code'>
            {next.name}
          </ToolCheckpointText>
        </g>
      ) : null}
    </g>
  )
}
