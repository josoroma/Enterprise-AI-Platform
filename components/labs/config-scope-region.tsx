import { FRAMES } from '@/lib/labs/config-scope/constants'
import { tabPath } from '@/lib/labs/config-scope/drawing'
import type { Frame, Region, Title } from '@/lib/labs/config-scope/types'

type ConfigScopeRegionProps = { region: Region; title: Title; frame: Frame }

/** A group of files that go to the same people, drawn as a folder. */
export const ConfigScopeRegion = ({
  region,
  title: { name, note },
  frame,
}: ConfigScopeRegionProps) => (
  <g aria-hidden>
    <path
      d={tabPath(region)}
      className='fill-muted/60 stroke-foreground/30'
      strokeDasharray={region.kind === 'repository' ? undefined : '4 3'}
    />
    <text
      x={region.x + frame.row.inset + 5}
      y={region.y + 16}
      fontSize={FRAMES.wide.fontSize}
      className='fill-foreground'
    >
      <tspan className='font-semibold'>{name}</tspan>
      <tspan dx={6}>{note}</tspan>
    </text>
  </g>
)
