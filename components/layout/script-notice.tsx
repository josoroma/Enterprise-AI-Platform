import type { Locale } from '@/lib/i18n/types'
import { SITE_TEXT } from '@/lib/site/constants'

/** Shown only when JavaScript is off, on the parts that cannot work then. */
export const ScriptNotice = ({ locale }: { locale: Locale }) => (
  <noscript>
    <p className='mt-2 font-medium'>{SITE_TEXT.needsScript[locale]}</p>
  </noscript>
)
