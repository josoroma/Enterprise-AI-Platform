import { cn } from '@/lib/design/cn'
import { SMALL_TEXT } from '@/lib/labs/retry-loop/constants'
import { paperHeight, rowY, traceSheet } from '@/lib/labs/retry-loop/geometry'
import type { DrawingView, Frame } from '@/lib/labs/retry-loop/types'

type RetryLoopDocumentProps = Pick<
  DrawingView,
  'document' | 'lines' | 'elsewhere' | 'isSplit'
> & { frame: Frame }

/**
 * What the document says. When the data is on a paper nobody sent, this one is
 * shorter, and the other is under it as an empty outline.
 */
export const RetryLoopDocument = ({
  frame,
  document,
  lines,
  elsewhere,
  isSplit,
}: RetryLoopDocumentProps) => {
  const { paper, title, label, value: valueSize } = frame
  const top = rowY(frame, lines.length) - paper.row / 2
  const height = elsewhere ? top : paperHeight(frame)
  return (
    <g transform={`translate(0 ${paper.y})`}>
      <path
        d={traceSheet(paper.width, height, 12)}
        strokeWidth={1.25}
        className='fill-card stroke-foreground/50'
      />
      <path
        d={`M${paper.width - 12} 0V12H${paper.width}`}
        strokeWidth={1.25}
        className='fill-none stroke-foreground/50'
      />
      <text
        x={paper.pad}
        y={paper.head * 0.72}
        fontSize={title}
        className={cn('fill-foreground font-semibold', SMALL_TEXT)}
      >
        {document}
      </text>
      {lines.map(({ id, label: name, value }, index) => (
        <g key={id} transform={`translate(${paper.pad} ${rowY(frame, index)})`}>
          <text
            y={-label * 0.28}
            fontSize={label}
            className={cn('fill-muted-foreground', SMALL_TEXT)}
          >
            {name}
          </text>
          <text
            y={valueSize * 0.98}
            fontSize={valueSize}
            className={cn('fill-foreground font-medium', SMALL_TEXT)}
          >
            {value}
          </text>
        </g>
      ))}
      {elsewhere ? (
        <g transform={`translate(0 ${top + 5})`}>
          <rect
            width={paper.width}
            height={paperHeight(frame) - top - 5}
            rx={8}
            strokeWidth={1.25}
            strokeDasharray='4 4'
            className='fill-transparent stroke-foreground/50'
          />
          <text
            x={paper.pad}
            y={paper.row * 0.36}
            fontSize={label}
            className={cn('fill-foreground', SMALL_TEXT)}
          >
            {elsewhere.name}
          </text>
          <text
            x={paper.pad}
            y={paper.row * 0.36 + label * 1.25}
            fontSize={label}
            className={cn('fill-muted-foreground', SMALL_TEXT)}
          >
            {elsewhere.note}
          </text>
        </g>
      ) : null}
      {isSplit ? (
        <g
          transform={`translate(${paper.width - 17} ${rowY(frame, 0) + paper.row / 2})`}
        >
          <g className='origin-center animate-pop [transform-box:fill-box]'>
            <circle
              r={9.5}
              strokeWidth={1.5}
              className='fill-card stroke-destructive'
            />
            <path
              d='M-4-2.2h8M-4 2.2h8M2.6-5.4-2.6 5.4'
              strokeWidth={1.6}
              strokeLinecap='round'
              className='fill-none stroke-destructive'
            />
          </g>
        </g>
      ) : null}
    </g>
  )
}
