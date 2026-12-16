import { cn } from '@/lib/design/cn'
import { GLYPHS } from '@/lib/labs/retention-timeline/constants'
import type { CellState, Glyph } from '@/lib/labs/retention-timeline/types'

type RetentionTimelineGlyphProps = { glyph: Glyph; state: CellState }

/** One document: in the hand, inside a box of the archive, or gone. */
export const RetentionTimelineGlyph = ({
  glyph,
  state,
}: RetentionTimelineGlyphProps) => {
  const { outline, lines } = GLYPHS[glyph]
  const layer = (shown: CellState) =>
    cn('transition-opacity', state !== shown && 'opacity-0')
  return (
    <g strokeWidth={1.5} strokeLinejoin='round' strokeLinecap='round'>
      <g className={layer('gone')}>
        <path
          d={outline}
          strokeDasharray='2 3'
          className='fill-none stroke-foreground/60'
        />
      </g>
      <g className={layer('archived')}>
        <path
          d='M-10 -9H10V-3.5H-10ZM-8.5 -3.5H8.5V9H-8.5ZM-3 1H3'
          className='fill-card stroke-foreground'
        />
      </g>
      <g className={layer('at-hand')}>
        <path d={outline} className='fill-card stroke-signal' />
        <path d={lines} className='stroke-signal' />
      </g>
    </g>
  )
}
