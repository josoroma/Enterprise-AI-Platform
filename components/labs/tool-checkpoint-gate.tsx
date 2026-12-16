import { ToolCheckpointText } from '@/components/labs/tool-checkpoint-text'
import { cn } from '@/lib/design/cn'
import type { Frame, Gate, GateView } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointGateProps = {
  frame: Frame
  gate: Gate
  view: GateView
  /** Calls go back from here, so the note goes beside their way. */
  turnsBack?: boolean
  onPlace: () => void
}

/**
 * A point of the road where code can look at what goes by. With the rule, a
 * wall closes the road. Without it, a dashed line shows where it could be.
 */
export const ToolCheckpointGate = ({
  frame,
  gate: { badge, wall, title, event, note, idleNote, alone, target },
  view,
  turnsBack = false,
  onPlace,
}: ToolCheckpointGateProps) => {
  const [badgeX, badgeY] = badge
  const spot = turnsBack ? note : (idleNote ?? note)
  const down = view.event ? 0 : alone
  return (
    <g onClick={onPlace} className='group cursor-pointer touch-manipulation'>
      <rect
        {...target}
        rx={10}
        className='fill-transparent transition-colors group-hover:fill-foreground/5'
      />
      <path
        d={
          frame.isUpright
            ? `M${wall.x} ${badgeY}H${badgeX}`
            : `M${badgeX} ${badgeY}V${wall.y + wall.height}`
        }
        strokeWidth={1.5}
        strokeDasharray='4 4'
        className='stroke-foreground/60'
      />
      <rect
        {...wall}
        rx={3}
        className={cn(
          'fill-signal transition-[scale] duration-300 [transform-box:fill-box]',
          frame.isUpright ? 'origin-right' : 'origin-top',
          !view.isOn && (frame.isUpright ? 'scale-x-0' : 'scale-y-0'),
        )}
      />
      <circle
        cx={badgeX}
        cy={badgeY}
        r={9}
        strokeWidth={1.5}
        className='fill-card stroke-foreground/60 transition-colors group-hover:stroke-signal'
      />
      <path
        d={`M${badgeX - 4} ${badgeY}h8m-4-4v8`}
        strokeWidth={1.75}
        strokeLinecap='round'
        className='stroke-foreground/70'
      />
      <ToolCheckpointText at={{ ...title, y: title.y + down }} look='title'>
        {view.title}
      </ToolCheckpointText>
      {view.event ? (
        <ToolCheckpointText at={event} look='quiet'>
          {view.event}
        </ToolCheckpointText>
      ) : null}
      {view.note ? (
        <ToolCheckpointText
          at={frame.isUpright ? { ...spot, y: spot.y + down } : spot}
        >
          {view.note}
        </ToolCheckpointText>
      ) : null}
    </g>
  )
}
