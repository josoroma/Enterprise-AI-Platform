import { cn } from '@/lib/design/cn'
import { MARKS, PERSON, SMALL_TEXT } from '@/lib/labs/retry-loop/constants'
import {
  attemptX,
  paperHeight,
  traceWire,
} from '@/lib/labs/retry-loop/geometry'
import type { DrawingView, Frame } from '@/lib/labs/retry-loop/types'
import { wrapLines } from '@/lib/labs/text'

type RetryLoopCheckProps = Pick<
  DrawingView,
  'turn' | 'check' | 'isErrorSent'
> & { frame: Frame }

/**
 * What the check says about the last attempt, or the person who has the case.
 * The way back to the request is drawn in full once the error goes on it.
 */
export const RetryLoopCheck = ({
  frame,
  turn,
  check: { by, isPassed, text, code },
  isErrorSent,
}: RetryLoopCheckProps) => {
  const { inner, paper, check, label, title } = frame
  const isPerson = by === 'person'
  const stem = attemptX(frame) + paper.width / 2
  const lines = [...(code ? [code] : []), ...wrapLines(text, check.wrap, 2)]
  const gap = label * 1.35
  return (
    <g>
      <path
        d={`M${stem} ${paper.y + paperHeight(frame)}V${check.y}`}
        strokeWidth={2}
        className='stroke-foreground/50'
      />
      {isPerson ? null : (
        <>
          <path
            d={traceWire(frame)}
            strokeWidth={isErrorSent ? 2.25 : 1.25}
            strokeDasharray={isErrorSent ? undefined : '4 4'}
            className={cn(
              'fill-none',
              isErrorSent ? 'stroke-signal' : 'stroke-foreground/35',
            )}
          />
          <path
            d={`M${inner + 7} ${frame.piece.y + frame.piece.height / 2 - 4.5}l-5 4.5 5 4.5`}
            strokeWidth={isErrorSent ? 2.25 : 1.25}
            strokeLinecap='round'
            strokeLinejoin='round'
            className={cn(
              'fill-none',
              isErrorSent ? 'stroke-signal' : 'stroke-foreground/35',
            )}
          />
        </>
      )}
      <g transform={`translate(0 ${check.y})`}>
        <rect
          width={inner}
          height={check.height}
          rx={10}
          strokeWidth={1.5}
          className={cn(
            'transition-colors duration-200',
            isPerson
              ? 'fill-card stroke-foreground'
              : isPassed
                ? 'fill-success/10 stroke-success'
                : 'fill-destructive/10 stroke-destructive',
          )}
        />
        <g key={turn} className='animate-reveal'>
          <g transform={`translate(22 ${check.height / 2})`}>
            {isPerson ? (
              <path
                d={PERSON}
                transform='scale(1.35)'
                strokeWidth={1.4}
                strokeLinecap='round'
                className='fill-none stroke-foreground'
              />
            ) : (
              <path
                d={MARKS[isPassed ? 'good' : 'bad']}
                transform='scale(1.7)'
                strokeWidth={1.4}
                strokeLinecap='round'
                strokeLinejoin='round'
                className={cn(
                  'fill-none',
                  isPassed ? 'stroke-success' : 'stroke-destructive',
                )}
              />
            )}
          </g>
          {lines.map((line, index) => (
            <text
              key={line}
              x={38}
              y={
                check.height / 2 +
                label * 0.35 +
                (index - (lines.length - 1) / 2) * gap
              }
              fontSize={lines.length === 1 ? title : label}
              className={cn(
                'fill-foreground',
                line === code && 'font-mono font-medium',
                SMALL_TEXT,
              )}
            >
              {line}
            </text>
          ))}
        </g>
      </g>
    </g>
  )
}
