import { ErrorReportBadge } from '@/components/labs/error-report-badge'
import { ErrorReportGlyph } from '@/components/labs/error-report-glyph'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT, TONES } from '@/lib/labs/error-report/constants'
import type { Frame, RoadView, Tone } from '@/lib/labs/error-report/types'

type ErrorReportRoadProps = {
  frame: Frame
  road: RoadView
  y: number
  closedWord: string
  /** How it went, once the result has got there for the last time. */
  tone: Tone | null
  /** The times it has got there. */
  arrivals: number
}

/** The end of one road: its barrier, what happens there and what closed it. */
export const ErrorReportRoad = ({
  frame,
  road: { icon, label, closedBy, isTaken, tries },
  y,
  closedWord,
  tone,
  arrivals,
}: ErrorReportRoadProps) => {
  const { barrier, node, textX, fontSize, noteSize } = frame
  const isClosed = closedBy !== null
  const hasArrived = isTaken && arrivals > 0
  const failed = tries > 0 ? arrivals : 0
  const hasNote = isClosed || tries > 0
  return (
    <g transform={`translate(0 ${y})`}>
      <g transform={`translate(${barrier} 0)`}>
        <path
          d={`M0 ${-frame.road}V${frame.road}`}
          strokeWidth={4.5}
          strokeLinecap='round'
          className={cn(
            'origin-center stroke-foreground transition-[transform,opacity] duration-300 [transform-box:fill-box]',
            !isClosed && 'scale-y-0 opacity-0',
          )}
        />
      </g>
      <g transform={`translate(${node.x} 0)`}>
        <circle
          r={node.radius}
          strokeWidth={hasArrived ? 2.5 : 1.5}
          strokeDasharray={isClosed ? '3 3' : undefined}
          className={cn(
            'fill-card transition-colors duration-200',
            hasArrived
              ? tone === 'bad'
                ? 'stroke-destructive'
                : tone === 'good'
                  ? 'stroke-success'
                  : 'stroke-signal'
              : isClosed
                ? 'stroke-foreground/40'
                : 'stroke-foreground',
          )}
        />
        <ErrorReportGlyph
          icon={icon}
          scale={node.radius / 12}
          className={isClosed ? 'stroke-muted-foreground' : 'stroke-foreground'}
        />
        {tone && isTaken ? (
          <ErrorReportBadge
            x={node.radius * 0.6}
            y={-node.radius * 0.85}
            tone={tone}
          />
        ) : null}
      </g>
      <text
        x={textX}
        y={hasNote ? -2 : fontSize * 0.35}
        fontSize={fontSize}
        className={cn(
          isClosed ? 'fill-muted-foreground' : 'fill-foreground',
          isTaken && 'font-semibold',
          SMALL_TEXT,
        )}
      >
        {label}
      </text>
      {isClosed ? (
        <text
          x={textX}
          y={noteSize + 1.5}
          fontSize={noteSize}
          className={cn('fill-muted-foreground', SMALL_TEXT)}
        >
          <tspan className='@max-[19rem]:hidden'>{closedWord} </tspan>
          <tspan className='font-mono'>{closedBy}</tspan>
        </text>
      ) : null}
      {Array.from({ length: failed }, (_, index) => (
        <path
          key={index}
          d={TONES.bad.mark}
          transform={`translate(${textX + 5 + index * 16} ${noteSize - 2}) scale(1.25)`}
          strokeWidth={1.75}
          strokeLinecap='round'
          className='animate-reveal fill-none stroke-destructive'
        />
      ))}
    </g>
  )
}
