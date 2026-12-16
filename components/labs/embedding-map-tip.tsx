import type { KeyboardEvent, PointerEvent } from 'react'

import { formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { EMBEDDING_MAP_TEXT, MAP } from '@/lib/labs/embedding-map/constants'
import type { Arrow } from '@/lib/labs/embedding-map/types'
import { formatBearing, placeArrow } from '@/lib/labs/embedding-map/utils'

type EmbeddingMapTipProps = {
  locale: Locale
  arrow: Arrow
  /** Where the tip is now, on its way to `arrow`. */
  drawn: Arrow
  hintId: string
  onPointerDown: (event: PointerEvent<HTMLElement>) => void
  onKeyDown: (event: KeyboardEvent) => void
}

/**
 * The part of the arrow the reader holds. It is an HTML element over the
 * drawing, so it keeps its 48px when the drawing shrinks. Its role and value
 * follow the two-dimensional slider of UI SDK's color area.
 */
export const EmbeddingMapTip = ({
  locale,
  arrow,
  drawn,
  hintId,
  onPointerDown,
  onKeyDown,
}: EmbeddingMapTipProps) => {
  const { x, y } = placeArrow(drawn)
  return (
    <div
      role='slider'
      tabIndex={0}
      aria-label={pick(EMBEDDING_MAP_TEXT.tip, locale)}
      aria-roledescription={pick(EMBEDDING_MAP_TEXT.tipRole, locale)}
      aria-describedby={hintId}
      aria-valuemin={0}
      aria-valuemax={359}
      aria-valuenow={Math.round(arrow.bearing) % 360}
      aria-valuetext={fillText(pick(EMBEDDING_MAP_TEXT.tipValue, locale), {
        bearing: formatBearing(arrow.bearing),
        length: formatPercent(arrow.length),
      })}
      style={{
        left: `${50 + (50 * x) / MAP.half}%`,
        top: `${50 + (50 * y) / MAP.half}%`,
      }}
      className='absolute size-12 -translate-1/2 cursor-grab touch-none rounded-full active:cursor-grabbing'
      onPointerDown={onPointerDown}
      onKeyDown={onKeyDown}
      onClick={(event) => event.stopPropagation()}
    />
  )
}
