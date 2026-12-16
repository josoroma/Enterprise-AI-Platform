import type { ReactNode } from 'react'

import { ProgressLoader } from '@/components/layout/progress-loader'
import { SiteFooter } from '@/components/layout/site-footer'
import { SiteHeader } from '@/components/layout/site-header'
import type { Locale } from '@/lib/i18n/types'
import { CONTENT_ID, SITE_TEXT } from '@/lib/site/constants'

type SiteFrameProps = { locale: Locale; children: ReactNode }

/** What surrounds every page: skip link, header, main and footer. */
export const SiteFrame = ({ locale, children }: SiteFrameProps) => (
  <>
    <a
      href={`#${CONTENT_ID}`}
      className='fixed top-2 left-5 z-50 flex h-12 -translate-y-20 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground focus:translate-y-0'
    >
      {SITE_TEXT.skip[locale]}
    </a>
    <ProgressLoader />
    <SiteHeader locale={locale} />
    <main id={CONTENT_ID} tabIndex={-1} className='flex-1 outline-none'>
      {children}
    </main>
    <SiteFooter locale={locale} />
  </>
)
