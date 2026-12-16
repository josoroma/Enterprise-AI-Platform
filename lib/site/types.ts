import type { Locale, Localized } from '@/lib/i18n/types'

export type SiteNavItem = {
  id: 'courses' | 'about'
  label: Localized
  /** Written as the Spanish edition has it, without a language prefix. */
  path: string
  hash?: string
}

export type PageDetails = {
  path: string
  locale: Locale
  title: string
  description: string
}

/** The props Next.js gives a page, with the route's own params. */
export type RouteProps<Param extends string> = {
  params: Promise<Record<Param, string>>
}
