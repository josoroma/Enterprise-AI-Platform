import { ToolCheckpointDot } from '@/components/labs/tool-checkpoint-dot'
import { ToolCheckpointText } from '@/components/labs/tool-checkpoint-text'
import type { Frame, Scene } from '@/lib/labs/tool-checkpoint/types'

type ToolCheckpointCountsProps = {
  frame: Frame
  scene: Pick<Scene, 'legend' | 'formats' | 'clean'>
  /** Says whose the clean one is: "what Claude reads". */
  reads: string
}

/** What each mark means, with how many there are of it so far. */
export const ToolCheckpointCounts = ({
  frame: { legend, formats },
  scene,
  reads,
}: ToolCheckpointCountsProps) => (
  <g>
    {scene.legend.map(({ look, count, name }, index) => {
      const y = legend.y + index * legend.line
      return (
        <g key={look.tone}>
          <ToolCheckpointDot x={legend.x} y={y - 4.5} look={look} />
          <text
            x={legend.x + 29}
            y={y}
            textAnchor='end'
            className='fill-foreground font-semibold tabular-nums'
          >
            {count}
          </text>
          <ToolCheckpointText
            at={{ x: legend.x + 35, y, anchor: 'start' }}
            look={look.tone === 'done' || count === 0 ? 'plain' : 'bad'}
          >
            {name}
          </ToolCheckpointText>
        </g>
      )
    })}
    {scene.formats?.map(({ shape, sample, tool, missed }, index) => {
      const y = formats.y + index * formats.line
      return (
        <g key={sample}>
          <ToolCheckpointDot
            x={formats.x}
            y={y - 4.5}
            look={{ shape, tone: 'open' }}
          />
          <ToolCheckpointText
            at={{ x: formats.x + 13, y, anchor: 'start' }}
            look='code'
          >
            {sample}
          </ToolCheckpointText>
          {formats.name === null ? null : (
            <ToolCheckpointText
              at={{ x: formats.name, y, anchor: 'start' }}
              look='quiet'
            >
              {tool}
            </ToolCheckpointText>
          )}
          {missed > 0 ? (
            <g>
              <ToolCheckpointDot
                x={formats.missed}
                y={y - 4.5}
                look={{ shape: 'disc', tone: 'harm' }}
              />
              <ToolCheckpointText
                at={{ x: formats.missed + 9, y, anchor: 'start' }}
                look='bad'
              >
                {missed}
              </ToolCheckpointText>
            </g>
          ) : null}
        </g>
      )
    })}
    {scene.clean ? (
      <g className='animate-reveal'>
        <ToolCheckpointDot
          x={formats.x}
          y={formats.y + 3 * formats.line - 4.5}
          look={{ shape: 'disc', tone: 'done' }}
        />
        <ToolCheckpointText
          at={{
            x: formats.x + 13,
            y: formats.y + 3 * formats.line,
            anchor: 'start',
          }}
          look='code'
        >
          {scene.clean}
        </ToolCheckpointText>
        {formats.name === null ? null : (
          <ToolCheckpointText
            at={{
              x: formats.name,
              y: formats.y + 3 * formats.line,
              anchor: 'start',
            }}
          >
            {reads}
          </ToolCheckpointText>
        )}
      </g>
    ) : null}
  </g>
)
