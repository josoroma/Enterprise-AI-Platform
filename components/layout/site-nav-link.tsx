'use client'

import Link from 'next/link'
import type { ComponentProps } from 'react'

import { useSiteNav } from '@/hooks/use-site-nav'
import type { Locale } from '@/lib/i18n/types'
import type { SiteNavItem } from '@/lib/site/types'
import { navHref } from '@/lib/site/utils'

type SiteNavLinkProps = Omit<ComponentProps<typeof Link>, 'href'> & {
  item: SiteNavItem
  locale: Locale
}

/** A main link that knows whether the reader is on its page. */
export const SiteNavLink = ({ item, locale, ...props }: SiteNavLinkProps) => (
  <Link {...props} href={navHref(item, locale)} aria-current={useSiteNav(item)}>
    {item.label[locale]}
  </Link>
)
