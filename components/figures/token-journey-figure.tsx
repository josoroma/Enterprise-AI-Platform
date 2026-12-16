'use client'

import { FigureFrame } from '@/components/figures/figure-frame'
import { TokenJourneyDrawing } from '@/components/figures/token-journey-drawing'
import { useFigurePlayback } from '@/hooks/use-figure-playback'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  NARROW_JOURNEY,
  TOKEN_JOURNEY_TEXT,
  WIDE_JOURNEY,
} from '@/lib/labs/token-journey/constants'
import { journeyView } from '@/lib/labs/token-journey/utils'

type TokenJourneyFigureProps = { caption: string; locale: Locale }

export const TokenJourneyFigure = ({
  caption,
  locale,
}: TokenJourneyFigureProps) => (
  <FigureFrame locale={locale} caption={caption} playback={useFigurePlayback()}>
    <div
      role='img'
      aria-label={pick(TOKEN_JOURNEY_TEXT.description, locale)}
      className='@container'
    >
      <TokenJourneyDrawing
        view={journeyView(locale, NARROW_JOURNEY)}
        className='mx-auto max-w-sm @xl:hidden'
      />
      <TokenJourneyDrawing
        view={journeyView(locale, WIDE_JOURNEY)}
        className='mx-auto hidden max-w-3xl @xl:block'
      />
    </div>
  </FigureFrame>
)
