import { cn } from '@/lib/design/cn'
import { FATE_LOOKS } from '@/lib/labs/tool-router/constants'
import type { Fate } from '@/lib/labs/tool-router/types'

type ToolRouterMarkProps = { fate: Fate; radius: number }

/** How a message did, as a sign around the middle of its place. */
export const ToolRouterMark = ({ fate, radius }: ToolRouterMarkProps) => {
  const { path, stroke } = FATE_LOOKS[fate]
  return (
    <>
      <circle
        r={radius}
        strokeWidth={1.75}
        className={cn('fill-card transition-[stroke]', stroke)}
      />
      <path
        d={path}
        transform={`scale(${radius / 7})`}
        strokeWidth={2}
        strokeLinecap='round'
        strokeLinejoin='round'
        className={cn('fill-none', stroke)}
      />
    </>
  )
}
