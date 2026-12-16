import { motion, type Transition } from 'motion/react'

import { RetentionTimelineAxis } from '@/components/labs/retention-timeline-axis'
import { RetentionTimelineGlyph } from '@/components/labs/retention-timeline-glyph'
import { RetentionTimelineStretch } from '@/components/labs/retention-timeline-stretch'
import { RetentionTimelineWindow } from '@/components/labs/retention-timeline-window'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'
import { RETENTION_TIMELINE_TEXT as TEXT } from '@/lib/labs/retention-timeline/constants'
import type { Glyph, TrackPicture } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineBandProps = {
  locale: Locale
  id: string
  picture: TrackPicture
  glyph: Glyph
  transition: Transition
  className: string
}

/**
 * The data by its age: at hand, then in the archive, then gone. The rules about
 * the archive are above the band and the ones about deleting are below it.
 */
export const RetentionTimelineBand = ({
  locale,
  id,
  picture,
  glyph,
  transition,
  className,
}: RetentionTimelineBandProps) => {
  const { frame, height, marks, band, cells, words, windows, lines } = picture
  const shown = cn('transition-opacity', !band.isRecorded && 'opacity-0')
  return (
    <svg
      viewBox={`0 0 ${frame.width} ${height}`}
      className={cn('block h-auto w-full select-none', className)}
    >
      <path
        d={marks
          .map(({ x }) => `M${x} ${frame.top}V${height - frame.axis.height}`)
          .join('')}
        className='stroke-border'
      />
      {lines.map(({ event, x, top, bottom }) => (
        <motion.path
          key={event}
          initial={false}
          animate={{ x }}
          transition={transition}
          d={`M0 ${top}V${bottom}`}
          className='stroke-signal stroke-2'
        />
      ))}
      {windows.map((window) => (
        <RetentionTimelineWindow
          key={window.id}
          window={window}
          frame={frame}
          transition={transition}
        />
      ))}
      {/* What is left when the data is gone, or was never kept. */}
      <rect
        x={band.start}
        y={band.y}
        width={band.end - band.start}
        height={band.height}
        rx={6}
        strokeDasharray='3 4'
        className='fill-card stroke-foreground/60'
      />
      <g className={shown}>
        <RetentionTimelineStretch id={id} band={band} transition={transition} />
      </g>
      {cells.map(({ id: cell, x, state }) => (
        <g
          key={cell}
          transform={`translate(${x} ${band.y + frame.band.glyphY})`}
          className={shown}
        >
          <RetentionTimelineGlyph glyph={glyph} state={state} />
        </g>
      ))}
      {words.map(({ state, text, x }) => (
        <motion.text
          key={state}
          initial={false}
          animate={{ x }}
          transition={transition}
          y={band.y + frame.band.wordY}
          textAnchor='middle'
          className={cn(
            'fill-foreground',
            state === 'archived' &&
              'stroke-card stroke-4 [paint-order:stroke] [stroke-linejoin:round]',
          )}
        >
          {text}
        </motion.text>
      ))}
      {band.isRecorded ? null : (
        <text
          x={(band.start + band.end) / 2}
          y={band.y + band.height / 2}
          dy='0.35em'
          textAnchor='middle'
          className='fill-foreground'
        >
          {TEXT.nothingKept[locale]}
        </text>
      )}
      <RetentionTimelineAxis locale={locale} picture={picture} />
    </svg>
  )
}
