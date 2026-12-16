import type { KeyboardEvent } from 'react'

import { cn } from '@/lib/design/cn'
import { DRAWING } from '@/lib/labs/guardrail-filter/constants'
import type { Frame, LaneDrawing } from '@/lib/labs/guardrail-filter/types'

type GuardrailFilterRowProps = {
  drawing: LaneDrawing
  frame: Frame
  onOpen: (id: string) => void
  onKeyDown: (event: KeyboardEvent<SVGElement>) => void
}

/** The lane as a button that shows its message in full. */
export const GuardrailFilterRow = ({
  drawing: { lane, y, words },
  frame,
  onOpen,
  onKeyDown,
}: GuardrailFilterRowProps) => {
  const { numberRadius, fontSize, laneGap } = DRAWING
  const height = frame.pitch - laneGap
  const box = {
    x: 1,
    y: y - height / 2,
    width: frame.width - 2,
    height,
    rx: 12,
  }
  return (
    <g>
      <rect
        {...box}
        role='button'
        tabIndex={lane.isOpen ? 0 : -1}
        aria-label={lane.name}
        aria-pressed={lane.isOpen}
        onClick={() => onOpen(lane.id)}
        onKeyDown={onKeyDown}
        className={cn(
          'peer cursor-pointer touch-manipulation outline-none',
          lane.isOpen
            ? 'fill-signal/8 stroke-signal'
            : 'fill-transparent hover:fill-foreground/5',
        )}
      />
      <rect
        {...box}
        className='pointer-events-none fill-none stroke-signal stroke-3 opacity-0 peer-focus-visible:opacity-100'
      />
      <g aria-hidden className='pointer-events-none'>
        <circle
          cx={frame.number}
          cy={y}
          r={numberRadius}
          strokeWidth={1.5}
          className={
            lane.isOpen
              ? 'fill-signal stroke-signal'
              : 'fill-card stroke-foreground/60'
          }
        />
        <text
          x={frame.number}
          y={y + fontSize * 0.36}
          textAnchor='middle'
          fontSize={fontSize}
          className={cn(
            'font-mono font-medium',
            lane.isOpen ? 'fill-background' : 'fill-foreground',
          )}
        >
          {lane.number}
        </text>
        {words.map((line) => (
          <text
            key={line.y}
            x={frame.words?.x}
            y={line.y}
            fontSize={fontSize}
            className='fill-foreground'
          >
            {line.text}
          </text>
        ))}
      </g>
    </g>
  )
}
