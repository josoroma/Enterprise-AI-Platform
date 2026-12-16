import { usePathname } from 'next/navigation'

import type { Locale } from '@/lib/i18n/types'
import { splitLocale, switchLocalePath } from '@/lib/i18n/utils'
import { LANGUAGE_NAMES } from '@/lib/site/constants'

/** The other edition of this page: its language, name and address. */
export const useSiteLanguage = () => {
  const pathname = usePathname()
  const locale: Locale = splitLocale(pathname).locale === 'es' ? 'en' : 'es'
  return {
    locale,
    name: LANGUAGE_NAMES[locale],
    href: switchLocalePath(pathname, locale),
  }
}
