import Link from 'next/link'

import { ColorSchemeMenu } from '@/components/layout/color-scheme-menu'
import { JosoromaLogo } from '@/components/layout/josoroma-logo'
import { LanguageSwitch } from '@/components/layout/language-switch'
import { PageContainer } from '@/components/layout/page-container'
import { SiteMenu } from '@/components/layout/site-menu'
import { SiteNavLink } from '@/components/layout/site-nav-link'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'
import { SITE_NAME, SITE_NAV, SITE_TEXT } from '@/lib/site/constants'

type SiteHeaderProps = { locale: Locale }

/**
 * One row while everything fits. Large text moves the controls, whole, to a
 * second one, and then the header does not stay in view.
 */
export const SiteHeader = ({ locale }: SiteHeaderProps) => (
  <header className='sticky top-(--header-top) z-40 border-b bg-background'>
    <PageContainer className='flex min-h-16 flex-wrap items-center justify-end gap-x-2 gap-y-3 py-1'>
      <Link
        href={localePath('/', locale)}
        aria-label={`${SITE_NAME}, ${SITE_TEXT.home[locale]}`}
        className='mr-auto flex h-11 min-w-0 items-center gap-4 rounded-md'
      >
        <JosoromaLogo className='h-7 w-auto min-w-0' />
        <span className='hidden border-l pl-4 text-sm font-medium whitespace-nowrap sm:block'>
          {SITE_NAME}
        </span>
      </Link>
      <div className='-my-1 flex flex-wrap items-center justify-end gap-2 self-stretch'>
        <nav
          aria-label={SITE_TEXT.mainNav[locale]}
          className='hidden self-stretch whitespace-nowrap md:flex md:gap-2'
        >
          {SITE_NAV.map((item) => (
            <SiteNavLink
              key={item.id}
              item={item}
              locale={locale}
              className='relative flex items-center px-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground aria-[current]:text-foreground aria-[current]:after:absolute aria-[current]:after:inset-x-3 aria-[current]:after:-bottom-px aria-[current]:after:h-0.5 aria-[current]:after:rounded-full aria-[current]:after:border aria-[current]:after:border-transparent aria-[current]:after:bg-signal'
            />
          ))}
        </nav>
        <LanguageSwitch />
        <div className='-mr-3 hidden md:block'>
          <ColorSchemeMenu locale={locale} />
        </div>
        <div className='-mr-[min(0.625rem,6.25vw)] md:hidden'>
          <SiteMenu locale={locale} />
        </div>
      </div>
    </PageContainer>
  </header>
)
