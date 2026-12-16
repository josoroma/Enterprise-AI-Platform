'use client'

import dynamic from 'next/dynamic'

import type { Locale } from '@/lib/i18n/types'

type FigureHostProps = {
  figure: 'token-journey'
  caption: string
  locale: Locale
}

const TokenJourneyFigure = dynamic(() =>
  import('@/components/figures/token-journey-figure').then(
    (file) => file.TokenJourneyFigure,
  ),
)

/** Loads the figure a lesson asks for. No Suspense, as in `LabHost`. */
export const FigureHost = ({ figure, caption, locale }: FigureHostProps) => (
  <>
    {figure === 'token-journey' && (
      <TokenJourneyFigure caption={caption} locale={locale} />
    )}
  </>
)
