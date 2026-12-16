import type { Locale } from '@/lib/i18n/types'

/**
 * The regions fix the number and date style. es-MX writes 8,192 and 4.7, as the
 * Spanish exam guide for Latin America does.
 */
const region = (locale: Locale): string => (locale === 'es' ? 'es-MX' : 'en-US')

export const formatNumber = (
  value: number,
  locale: Locale,
  decimals = 0,
): string =>
  new Intl.NumberFormat(region(locale), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value)

/**
 * Dollars as each edition writes them: "36 dólares", "$36". Cents appear only
 * when there are some. `decimals` is the most to show: 0 for whole dollars, and
 * more than 2 for a price below a cent, such as 0.00165.
 */
export const formatMoney = (
  value: number,
  locale: Locale,
  decimals = 2,
): string => {
  const digits = {
    minimumFractionDigits: Math.min(2, decimals),
    maximumFractionDigits: decimals,
    trailingZeroDisplay: 'stripIfInteger',
    // What rounds to nothing is "0", not "-0".
    signDisplay: 'negative',
  } as const
  if (locale === 'en')
    return new Intl.NumberFormat(region(locale), {
      ...digits,
      style: 'currency',
      currency: 'USD',
    }).format(value)
  const amount = new Intl.NumberFormat(region(locale), digits).format(value)
  return `${amount} ${/^-?1$/.test(amount) ? 'dólar' : 'dólares'}`
}

/**
 * Names in a row: "B, C y D", "B, C and D". en-GB leaves out the comma before
 * "and", as the written English of the courses does.
 */
export const formatList = (items: readonly string[], locale: Locale): string =>
  new Intl.ListFormat(locale === 'es' ? region(locale) : 'en-GB', {
    type: 'conjunction',
  }).format(items)

/** Words someone chose or wrote, in the quote marks of each edition. */
export const quote = (text: string, locale: Locale): string =>
  locale === 'es' ? `«${text}»` : `“${text}”`

/** A label inside a sentence: "código", but "API key" and "S3" as they are. */
export const lowerFirst = (text: string, locale: Locale): string =>
  /^\p{Lu}[\p{Lu}\p{N}]/u.test(text)
    ? text
    : text.charAt(0).toLocaleLowerCase(locale) + text.slice(1)

/** The other way round: a phrase that becomes a label. */
export const upperFirst = (text: string, locale: Locale): string =>
  text.charAt(0).toLocaleUpperCase(locale) + text.slice(1)

/** A length of time in words: "90 minutos", "1 hour", "5 años". */
export const formatTime = (
  value: number,
  unit: 'second' | 'minute' | 'hour' | 'day' | 'week' | 'month' | 'year',
  locale: Locale,
): string =>
  new Intl.NumberFormat(region(locale), {
    style: 'unit',
    unit,
    unitDisplay: 'long',
  }).format(value)

/**
 * A share from 0 to 1 as a percentage with no space: 80%. With `decimals`, it
 * shows as many as the number needs, up to those: 83.5% and 95%.
 */
export const formatPercent = (share: number, decimals = 0): string => {
  const scale = 10 ** decimals
  return `${Math.round(share * 100 * scale) / scale}%`
}

/** An ISO day as "15 de diciembre de 2026" or "December 15, 2026". */
export const formatDay = (day: string, locale: Locale): string =>
  new Intl.DateTimeFormat(region(locale), {
    dateStyle: 'long',
    timeZone: 'UTC',
  }).format(new Date(`${day}T00:00:00Z`))

/** The day a moment falls on where the reader is, as an ISO day. */
export const isoDay = (moment: Date): string =>
  [
    String(moment.getFullYear()).padStart(4, '0'),
    String(moment.getMonth() + 1).padStart(2, '0'),
    String(moment.getDate()).padStart(2, '0'),
  ].join('-')
