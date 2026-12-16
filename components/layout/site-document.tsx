import type { ReactNode } from 'react'

import '@/app/globals.css'
import { SitePreferences } from '@/components/layout/site-preferences'
import { FONT_VARIABLES } from '@/lib/design/fonts'
import type { Locale } from '@/lib/i18n/types'

type SiteDocumentProps = { locale: Locale; children: ReactNode }

/**
 * The `<html>` and `<body>` of both editions and of the 404 page. A script in
 * SitePreferences changes `data-color-scheme` before React hydrates; `system`
 * is what a browser without scripts gets.
 */
export const SiteDocument = ({ locale, children }: SiteDocumentProps) => (
  <html
    lang={locale}
    data-color-scheme='system'
    data-scroll-behavior='smooth'
    className={FONT_VARIABLES}
    suppressHydrationWarning
  >
    <body className='flex min-h-dvh flex-col antialiased'>
      <SitePreferences>{children}</SitePreferences>
    </body>
  </html>
)
