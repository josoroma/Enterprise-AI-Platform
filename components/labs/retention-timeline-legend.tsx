import { RetentionTimelineGlyph } from '@/components/labs/retention-timeline-glyph'
import type { Locale } from '@/lib/i18n/types'
import {
  BAND_KEY,
  STATE_WORDS,
  RETENTION_TIMELINE_TEXT as TEXT,
} from '@/lib/labs/retention-timeline/constants'

type RetentionTimelineLegendProps = { locale: Locale }

/**
 * How to read the bands. A stretch of one cell has no room for its name, so
 * the three states of a document are named here as well.
 */
export const RetentionTimelineLegend = ({
  locale,
}: RetentionTimelineLegendProps) => (
  <div className='-mb-1 grid gap-2.5 px-2 text-sm sm:px-0'>
    <p className='leading-relaxed text-pretty text-muted-foreground'>
      {TEXT.legend[locale]}
    </p>
    <ul className='flex flex-wrap gap-x-4 gap-y-1.5'>
      {BAND_KEY.map(({ state, viewBox }) => (
        <li key={state} className='flex items-center gap-1.5'>
          <svg aria-hidden viewBox={viewBox} className='h-5.5 w-auto'>
            <RetentionTimelineGlyph glyph='sheet' state={state} />
          </svg>
          {STATE_WORDS[state][locale]}
        </li>
      ))}
    </ul>
  </div>
)
