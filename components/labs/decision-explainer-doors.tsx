import type { ReactNode } from 'react'

import { cn } from '@/lib/design/cn'
import { DRAWING } from '@/lib/labs/decision-explainer/constants'
import type { Drawing } from '@/lib/labs/decision-explainer/types'

type DecisionExplainerDoorsProps = {
  box: Drawing['box']
  isOpen: boolean
  /** Seen through from outside, so the doors have nothing on them. */
  isScanned: boolean
  /** What is drawn on the closed doors. */
  children: ReactNode
}

/**
 * A black box is black in both themes, so it keeps the dark tokens. In a
 * contrast theme it takes the colors of the page, and its outline closes it.
 */
export const DecisionExplainerDoors = ({
  box: { x, y, width, height },
  isOpen,
  isScanned,
  children,
}: DecisionExplainerDoorsProps) => {
  const half = width / 2
  // Inside the outline, so it never shows past it.
  const corner = DRAWING.corner - 1
  const door = `M0 ${corner}a${corner} ${-corner} 0 0 1 ${corner} ${-corner}H${half + 0.5}V${height}H${corner}a${-corner} ${-corner} 0 0 1 ${-corner} ${-corner}Z`
  return (
    <g data-color-scheme='dark'>
      {([1, -1] as const).map((side) => (
        <g
          key={side}
          style={{
            transform: `translate(${side === 1 ? x : x + width}px, ${y}px) scaleX(${isOpen ? 0 : side})`,
          }}
          className='transition-transform duration-300 ease-in-out'
        >
          <path d={door} className='fill-background' />
          <g
            fill='none'
            strokeLinecap='round'
            className={cn(
              'stroke-foreground transition-opacity duration-200',
              isScanned && 'opacity-0',
            )}
          >
            <path
              d={`M${half} ${DRAWING.header}V${height - 8}`}
              strokeWidth={0.75}
              strokeOpacity={0.5}
            />
            <path
              d={`M${half - 8} ${height / 2 - 14}v28`}
              strokeWidth={3}
              strokeOpacity={0.8}
            />
          </g>
        </g>
      ))}
      {children}
    </g>
  )
}
