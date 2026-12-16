import type { ReactNode } from 'react'

import { TEXT_LOOKS } from '@/lib/labs/tool-checkpoint/constants'
import type { Label } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointTextProps = {
  at: Label
  /** Set apart for code, for a title and for what went wrong. */
  look?: keyof typeof TEXT_LOOKS
  children: ReactNode
}

export const ToolCheckpointText = ({
  at: { x, y, anchor },
  look = 'plain',
  children,
}: ToolCheckpointTextProps) => (
  <text x={x} y={y} textAnchor={anchor} className={TEXT_LOOKS[look]}>
    {children}
  </text>
)
