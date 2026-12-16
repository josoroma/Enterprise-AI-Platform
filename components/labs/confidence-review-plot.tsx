import { cn } from '@/lib/design/cn'
import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import {
  AXIS,
  CONFIDENCE,
  CONFIDENCE_REVIEW_TEXT,
  SIDE_ROOM,
  SMALL_TEXT,
} from '@/lib/labs/confidence-review/constants'
import {
  floorOf,
  heightOf,
  placeOf,
  plotBands,
} from '@/lib/labs/confidence-review/plot'
import type { Frame, Mark } from '@/lib/labs/confidence-review/types'

type ConfidenceReviewPlotProps = {
  frame: Frame
  checked: readonly Mark[]
  threshold: number
  description: string
  locale: Locale
  className?: string
}

/**
 * The fields a person checked, by how sure the model was. The right ones stand
 * on the line and the wrong ones hang from it, so color is not the only sign.
 */
export const ConfidenceReviewPlot = ({
  frame,
  checked,
  threshold,
  description,
  locale,
  className,
}: ConfidenceReviewPlotProps) => {
  const { width, margin, top, axis, fontSize, dot } = frame
  const height = heightOf(frame)
  const floor = floorOf(frame)
  const line = placeOf(frame, threshold)
  const end = width - margin
  return (
    <svg
      role='img'
      aria-label={description}
      viewBox={`0 0 ${width} ${height}`}
      className={cn('pointer-events-none w-full overflow-visible', className)}
    >
      <rect
        x={margin}
        y={0}
        width={line - margin}
        height={height - axis}
        className='fill-foreground/7'
      />
      {line - margin >= SIDE_ROOM.person ? (
        <text
          x={line - 7}
          y={top - 4}
          textAnchor='end'
          fontSize={fontSize}
          className={cn('fill-foreground', SMALL_TEXT)}
        >
          {CONFIDENCE_REVIEW_TEXT.person[locale]}
        </text>
      ) : null}
      {end - line >= SIDE_ROOM.alone ? (
        <text
          x={line + 7}
          y={top - 4}
          fontSize={fontSize}
          className={cn('fill-signal font-medium', SMALL_TEXT)}
        >
          {CONFIDENCE_REVIEW_TEXT.alone[locale]}
        </text>
      ) : null}
      <path
        d={`M${margin} ${floor}H${end}`}
        className='stroke-foreground/30'
        strokeWidth={1}
      />
      {/* Another sample is another drawing, so it comes in again. */}
      <g key={checked.length} className='animate-reveal fill-none'>
        {plotBands(frame, checked, threshold).map(
          ({ band, right, wrong, isPassing }) => (
            <g key={band} strokeLinecap='round'>
              <path
                d={right}
                strokeWidth={dot.size}
                className={cn(
                  'transition-colors',
                  isPassing ? 'stroke-signal' : 'stroke-foreground/35',
                )}
              />
              <path
                d={wrong}
                strokeWidth={isPassing ? 2.2 : 1.4}
                className={cn(
                  'transition-colors',
                  isPassing ? 'stroke-destructive' : 'stroke-foreground/60',
                )}
              />
            </g>
          ),
        )}
      </g>
      {/* It goes up to the thumb of the slider. */}
      <path
        d={`M${line} -11V${height - axis}`}
        strokeWidth={2}
        className='stroke-signal'
      />
      {AXIS.map((confidence) => (
        <text
          key={confidence}
          x={
            confidence === CONFIDENCE.min
              ? 0
              : confidence === CONFIDENCE.max
                ? width
                : placeOf(frame, confidence)
          }
          y={height - 4}
          textAnchor={
            confidence === CONFIDENCE.min
              ? 'start'
              : confidence === CONFIDENCE.max
                ? 'end'
                : 'middle'
          }
          fontSize={fontSize}
          className={cn('fill-muted-foreground tabular-nums', SMALL_TEXT)}
        >
          {formatPercent(confidence / 100)}
        </text>
      ))}
    </svg>
  )
}
