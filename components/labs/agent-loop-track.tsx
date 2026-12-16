import { AgentLoopAnswer } from '@/components/labs/agent-loop-answer'
import { AgentLoopCall } from '@/components/labs/agent-loop-call'
import { AgentLoopCount } from '@/components/labs/agent-loop-count'
import { AgentLoopGate } from '@/components/labs/agent-loop-gate'
import { AgentLoopStop } from '@/components/labs/agent-loop-stop'
import { AgentLoopTool } from '@/components/labs/agent-loop-tool'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { AGENT_LOOP_TEXT, SMALL_TEXT } from '@/lib/labs/agent-loop/constants'
import {
  fitName,
  followCall,
  passArrows,
  placeTools,
  traceCall,
} from '@/lib/labs/agent-loop/track'
import type { LoopDrawing, Track } from '@/lib/labs/agent-loop/types'
import { wrapLines } from '@/lib/labs/text'

type AgentLoopTrackProps = {
  track: Track
  drawing: LoopDrawing
  locale: Locale
  className?: string
}

/**
 * The loop at one size. The road is drawn twice, its edge and then its surface,
 * so the branches open into it without a line across.
 */
export const AgentLoopTrack = ({
  track,
  drawing: { count, tools, gate, call, tone, description },
  locale,
  className,
}: AgentLoopTrackProps) => {
  const { left, right, top, bottom, corner, road } = track
  const places = placeTools(track, tools.length)
  const target = call ? places[call.tool] : undefined
  const trip =
    call && target !== undefined
      ? followCall(traceCall(track, target, call.outcome), call.at)
      : null
  const passed = passArrows(track, trip?.way ?? [])
  const middle = (top + bottom) / 2
  const stopped = track.model + track.stop.width / 2 + 9
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${track.width} ${track.height}`}
      className={cn('w-full', className)}
    >
      {[
        { key: 'edge', extra: 2, style: 'stroke-foreground/30' },
        { key: 'surface', extra: 0, style: 'stroke-secondary' },
      ].map(({ key, extra, style }) => (
        <g key={key} className={cn('fill-none', style)}>
          <rect
            x={left}
            y={top}
            width={right - left}
            height={bottom - top}
            rx={corner}
            strokeWidth={road + extra}
          />
          {places.map((x, index) =>
            tools[index]?.state === 'off' ? null : (
              <path
                key={x}
                d={`M${x} ${bottom}V${track.tool.y}`}
                strokeWidth={track.tool.spur + extra}
              />
            ),
          )}
        </g>
      ))}
      {count.isCut ? (
        <path
          d={`M${stopped} ${top - road / 2 - 4}v${road + 8}`}
          strokeWidth={5}
          strokeLinecap='round'
          className='stroke-destructive'
        />
      ) : null}
      {wrapLines(AGENT_LOOP_TEXT.comesBack[locale], 12, 2).map(
        (line, index) => (
          <text
            key={line}
            x={track.back.x}
            y={track.back.y + index * track.back.line}
            fontSize={track.fontSize}
            className={cn('fill-muted-foreground', SMALL_TEXT)}
          >
            {line}
          </text>
        ),
      )}
      <AgentLoopCount track={track} count={count} />
      {[
        {
          key: 'top',
          d: `M${(track.model + track.app) / 2 - 3} ${top - 5.5}l6 5.5-6 5.5`,
          isPassed: passed.top,
        },
        {
          key: 'left',
          d: `M${left - 5.5} ${middle + 3}l5.5-6 5.5 6`,
          isPassed: passed.left,
        },
      ].map(({ key, d, isPassed }) => (
        <path
          key={key}
          d={d}
          strokeWidth={2.5}
          strokeLinecap='round'
          strokeLinejoin='round'
          className={cn(
            'fill-none transition-colors',
            isPassed ? 'stroke-signal' : 'stroke-foreground/50',
          )}
        />
      ))}
      {call && trip ? <AgentLoopCall {...trip} lap={call.lap} /> : null}
      <AgentLoopGate
        track={track}
        gate={gate}
        you={AGENT_LOOP_TEXT.you[locale]}
      />
      <AgentLoopStop
        track={track}
        kind='model'
        name={AGENT_LOOP_TEXT.model[locale]}
        action={AGENT_LOOP_TEXT.decides[locale]}
      />
      <AgentLoopStop
        track={track}
        kind='app'
        name={AGENT_LOOP_TEXT.app[locale]}
        action={AGENT_LOOP_TEXT.runs[locale]}
      />
      {tools.map((tool, index) => {
        const x = places[index]
        return x === undefined ? null : (
          <AgentLoopTool
            key={tool.id}
            track={track}
            x={x}
            letters={fitName(track, tools.length)}
            tool={tool}
          />
        )
      })}
      <AgentLoopAnswer track={track} tone={tone} />
    </svg>
  )
}
