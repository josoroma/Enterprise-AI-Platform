import type { CSSProperties, ReactNode } from 'react'

import { cn } from '@/lib/design/cn'
import type { Spot } from '@/lib/labs/trace-inspector/types'
import { setSpot } from '@/lib/labs/trace-inspector/utils'

type TraceInspectorSpotProps = {
  spot: Spot
  isWide: boolean
  /** Drawn around 0,0, going right, with the steps below. */
  children: ReactNode
}

/** A place on the track. On a phone it turns, to go down with the steps right. */
export const TraceInspectorSpot = ({
  spot,
  isWide,
  children,
}: TraceInspectorSpotProps) => (
  <div
    style={setSpot(spot) as CSSProperties}
    className={cn(
      'absolute size-[calc(var(--u)*3.5)]',
      isWide
        ? 'top-0 left-[calc(var(--at)*1%+var(--off)*var(--u))] -translate-x-1/2'
        : 'top-[calc(var(--at)*1%+var(--off)*var(--u))] left-0 -translate-y-1/2',
    )}
  >
    <svg
      viewBox='-28 -28 56 56'
      className={cn(
        'size-full overflow-visible',
        !isWide && '-scale-y-100 rotate-90',
      )}
    >
      {children}
    </svg>
  </div>
)
