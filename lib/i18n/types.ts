import type { LOCALES } from '@/lib/i18n/constants'

export type Locale = (typeof LOCALES)[number]

/** Reader-facing text. Both editions are always present. */
export type Localized = Record<Locale, string>
