import Link from 'next/link'

import { ExternalLink } from '@/components/layout/external-link'
import { PageContainer } from '@/components/layout/page-container'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'
import { REPOSITORY_URL, SITE_TEXT } from '@/lib/site/constants'

type SiteFooterProps = { locale: Locale }

export const SiteFooter = ({ locale }: SiteFooterProps) => (
  <footer className='mt-24 border-t'>
    <PageContainer className='flex flex-col gap-x-12 gap-y-4 py-8 text-sm md:flex-row md:items-center md:justify-between'>
      <p className='max-w-[62ch] leading-relaxed text-pretty text-muted-foreground'>
        {SITE_TEXT.independence[locale]}
      </p>
      <ul className='flex shrink-0 flex-wrap gap-x-6'>
        <li>
          <Link
            href={localePath('/about/', locale)}
            className={cn(TEXT_LINK, 'flex min-h-11 items-center')}
          >
            {SITE_TEXT.about[locale]}
          </Link>
        </li>
        <li>
          <ExternalLink
            href={REPOSITORY_URL}
            locale={locale}
            className='flex min-h-11 items-center'
          >
            {SITE_TEXT.repository[locale]}
          </ExternalLink>
        </li>
      </ul>
    </PageContainer>
  </footer>
)
