import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { DEFAULT_LOCALE } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { localePath } from '@/lib/i18n/utils'
import { SITE_TEXT } from '@/lib/site/constants'

type MissingPageProps = { locale: Locale }

/** One language of the 404 page, with the way back to its edition. */
export const MissingPage = ({ locale }: MissingPageProps) => {
  // The page has one h1, in the language of its <html>.
  const Title = locale === DEFAULT_LOCALE ? 'h1' : 'h2'
  return (
    <section
      lang={locale}
      className='grid grid-cols-[minmax(0,1fr)] justify-items-start gap-5 border-t pt-8'
    >
      <Title className='text-4xl font-semibold tracking-tight text-balance sm:text-5xl'>
        {SITE_TEXT.missingTitle[locale]}
      </Title>
      <p className='max-w-[44ch] text-lg leading-relaxed text-pretty'>
        {SITE_TEXT.missingBody[locale]}
      </p>
      <Button size='lg' render={<Link href={localePath('/', locale)} />}>
        {SITE_TEXT.missingLink[locale]}
      </Button>
    </section>
  )
}
