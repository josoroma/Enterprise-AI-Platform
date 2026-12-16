import { cn } from '@/lib/design/cn'
import type { Point } from '@/lib/labs/tool-router/types'

type ToolRouterHookProps = { hook: Point; from: number; isPulling: boolean }

/** A ring under the rule. The cables it pulls go through it. */
export const ToolRouterHook = ({
  hook,
  from,
  isPulling,
}: ToolRouterHookProps) => (
  <g
    className={cn(
      'fill-none transition-[stroke]',
      isPulling ? 'stroke-signal' : 'stroke-foreground/30',
    )}
  >
    <path d={`M${hook.x} ${from}V${hook.y - 6}`} strokeWidth={2.5} />
    <ellipse cx={hook.x} cy={hook.y} rx={4} ry={6} strokeWidth={2.5} />
  </g>
)
