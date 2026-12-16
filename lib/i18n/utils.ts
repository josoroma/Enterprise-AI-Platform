import type { Locale, Localized } from '@/lib/i18n/types'

export const pick = (text: Localized, locale: Locale): string => text[locale]

/** Puts values into the `{name}` slots of an interface string. */
export const fillText = (
  text: string,
  values: Record<string, string | number>,
): string =>
  text.replace(/\{(\w+)\}/g, (slot, name: string) =>
    String(values[name] ?? slot),
  )

/**
 * The address of a page in one edition. Paths are written as the Spanish
 * edition has them: `/about/` becomes `/en/about/` in English.
 */
export const localePath = (path: string, locale: Locale): string => {
  const clean = `/${path.replace(/^\/+|\/+$/g, '')}`
  const prefix = locale === 'es' ? '' : `/${locale}`
  return clean === '/' ? `${prefix}/` : `${prefix}${clean}/`
}

/** Which edition a pathname belongs to, and its path without the prefix. */
export const splitLocale = (
  pathname: string,
): { locale: Locale; path: string } => {
  const english = /^\/en(?=\/|$)/
  return english.test(pathname)
    ? { locale: 'en', path: pathname.replace(english, '') || '/' }
    : { locale: 'es', path: pathname || '/' }
}

/** The same page in the other edition. */
export const switchLocalePath = (pathname: string, locale: Locale): string =>
  localePath(splitLocale(pathname).path, locale)
