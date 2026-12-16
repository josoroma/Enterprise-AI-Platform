import { RetryLoopMark } from '@/components/labs/retry-loop-mark'
import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/retry-loop/constants'
import {
  attemptX,
  paperHeight,
  rowY,
  traceLink,
} from '@/lib/labs/retry-loop/geometry'
import type { DrawingView, Frame } from '@/lib/labs/retry-loop/types'

type RetryLoopAttemptProps = Pick<
  DrawingView,
  'turn' | 'attempt' | 'under' | 'fields' | 'lines' | 'elsewhere'
> & { frame: Frame }

/** The last extraction, over the ones before it, and where each field is from. */
export const RetryLoopAttempt = ({
  frame,
  turn,
  attempt,
  under,
  fields,
  lines,
  elsewhere,
}: RetryLoopAttemptProps) => {
  const { paper, title, label, value: valueSize } = frame
  const x = attemptX(frame)
  const shown = Math.min(under, 3)
  return (
    <g transform={`translate(0 ${paper.y})`}>
      <g transform={`translate(${x} 0)`}>
        {Array.from({ length: shown }, (_, index) => shown - index).map(
          (place) => (
            <rect
              key={place}
              x={place * 5}
              y={place * -4}
              width={paper.width - place * 10}
              height={20}
              rx={6}
              strokeWidth={1.25}
              className='fill-card stroke-foreground/50'
            />
          ),
        )}
        <rect
          width={paper.width}
          height={paperHeight(frame)}
          rx={8}
          strokeWidth={1.25}
          className='fill-card stroke-foreground/50'
        />
        <text
          x={paper.pad}
          y={paper.head * 0.72}
          fontSize={title}
          className={cn('fill-foreground font-semibold', SMALL_TEXT)}
        >
          {attempt}
        </text>
      </g>
      {fields.map(({ id, name, value, from, mark }, index) => {
        const y = rowY(frame, index)
        // Data that is absent would have come from the paper under the document.
        const isLost = from === null && elsewhere !== null
        const source = isLost ? lines.length : from
        const isBad = mark === 'bad'
        return (
          <g key={id}>
            {source === null ? null : (
              <path
                d={traceLink(frame, source, index)}
                strokeWidth={mark ? 2.25 : 1.5}
                strokeDasharray={isBad ? '4 4' : undefined}
                className={cn(
                  'fill-none transition-colors duration-300',
                  isBad
                    ? 'stroke-destructive'
                    : mark === 'good'
                      ? 'stroke-success'
                      : 'stroke-foreground/50',
                )}
              />
            )}
            {mark ? (
              <rect
                x={x + 1.5}
                y={y - paper.row / 2 + 1}
                width={paper.width - 3}
                height={paper.row - 2}
                rx={6}
                className={isBad ? 'fill-destructive/10' : 'fill-success/10'}
              />
            ) : null}
            <g transform={`translate(${x + paper.pad} ${y})`}>
              <text
                y={-label * 0.28}
                fontSize={label}
                className={cn(
                  mark ? 'fill-foreground' : 'fill-muted-foreground',
                  'font-mono @max-[19rem]:font-sans',
                  SMALL_TEXT,
                )}
              >
                {name}
              </text>
              <text
                key={`${turn} ${value}`}
                y={valueSize * 0.98}
                fontSize={valueSize}
                className={cn(
                  'animate-reveal fill-foreground font-mono font-medium @max-[19rem]:font-sans',
                  SMALL_TEXT,
                )}
              >
                {value}
              </text>
            </g>
            {mark ? (
              <RetryLoopMark key={`${turn} ${mark}`} x={x} y={y} mark={mark} />
            ) : null}
          </g>
        )
      })}
    </g>
  )
}
