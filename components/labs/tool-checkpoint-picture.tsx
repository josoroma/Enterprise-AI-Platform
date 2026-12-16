import { ToolCheckpointCounts } from '@/components/labs/tool-checkpoint-counts'
import { ToolCheckpointDot } from '@/components/labs/tool-checkpoint-dot'
import { ToolCheckpointGate } from '@/components/labs/tool-checkpoint-gate'
import { ToolCheckpointPrompt } from '@/components/labs/tool-checkpoint-prompt'
import { ToolCheckpointRoad } from '@/components/labs/tool-checkpoint-road'
import { ToolCheckpointRule } from '@/components/labs/tool-checkpoint-rule'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { TOOL_CHECKPOINT_TEXT } from '@/lib/labs/tool-checkpoint/constants'
import type { Dot, Frame, Place, Scene } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointPictureProps = {
  locale: Locale
  frame: Frame
  scene: Scene
  dots: readonly Dot[]
  still: boolean
  /** A shortcut for a finger or a mouse: the control above does the same. */
  onPlace: (place: Place) => void
  className?: string
}

/** The road at one size, and the conversations on it. */
export const ToolCheckpointPicture = ({
  locale,
  frame,
  scene,
  dots,
  still,
  onPlace,
  className,
}: ToolCheckpointPictureProps) => (
  <svg
    role='img'
    aria-label={scene.description}
    viewBox={`0 0 ${frame.width} ${frame.height}`}
    fontSize={frame.fontSize}
    className={cn('w-full select-none', className)}
  >
    <ToolCheckpointRoad
      frame={frame}
      claude={TOOL_CHECKPOINT_TEXT.claude[locale]}
      scene={scene}
    />
    <ToolCheckpointPrompt
      frame={frame}
      isOn={scene.place === 'prompt'}
      name={TOOL_CHECKPOINT_TEXT.prompt[locale]}
      onPlace={() => onPlace('prompt')}
    />
    <ToolCheckpointGate
      frame={frame}
      gate={frame.before}
      view={scene.before}
      turnsBack={scene.lane !== null}
      onPlace={() => onPlace('before')}
    />
    <ToolCheckpointGate
      frame={frame}
      gate={frame.after}
      view={scene.after}
      onPlace={() => onPlace('after')}
    />
    <ToolCheckpointRule frame={frame} place={scene.place} still={still} />
    <g className='pointer-events-none'>
      {dots.map(({ x, y, look }, index) => (
        // A conversation is its place in the batch, which never changes.
        <ToolCheckpointDot
          key={index}
          x={x}
          y={y}
          look={look}
          radius={frame.seats.radius}
        />
      ))}
    </g>
    <ToolCheckpointCounts
      frame={frame}
      scene={scene}
      reads={TOOL_CHECKPOINT_TEXT.reads[locale]}
    />
  </svg>
)
