import type { Metadata } from 'next'

import { JosoromaLogo } from '@/components/layout/josoroma-logo'
import { MissingPage } from '@/components/layout/missing-page'
import { PageContainer } from '@/components/layout/page-container'
import { SiteDocument } from '@/components/layout/site-document'
import { DEFAULT_LOCALE, LOCALES } from '@/lib/i18n/constants'
import { SITE_NAME, SITE_TEXT } from '@/lib/site/constants'

const { es, en } = SITE_TEXT.missingTitle

export const metadata: Metadata = { title: `${es} · ${en} · ${SITE_NAME}` }

/** GitHub Pages has one 404 page for both editions, so it speaks both. */
const GlobalNotFound = () => (
  <SiteDocument locale={DEFAULT_LOCALE}>
    <main className='flex flex-1 flex-col'>
      <PageContainer className='flex flex-1 flex-col justify-center gap-14 py-16'>
        <JosoromaLogo className='h-8 w-auto max-w-full self-start' />
        <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,20rem),1fr))] gap-x-16 gap-y-14'>
          {LOCALES.map((locale) => (
            <MissingPage key={locale} locale={locale} />
          ))}
        </div>
      </PageContainer>
    </main>
  </SiteDocument>
)

export default GlobalNotFound
