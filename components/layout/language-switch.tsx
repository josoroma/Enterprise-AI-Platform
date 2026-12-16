'use client'

import Link from 'next/link'

import { useSiteLanguage } from '@/hooks/use-site-language'

/** A link to this same page in the other edition, named in its language. */
export const LanguageSwitch = () => {
  const { locale, name, href } = useSiteLanguage()
  return (
    <Link
      href={href}
      lang={locale}
      hrefLang={locale}
      prefetch={false}
      className='flex h-11 items-center rounded-full px-4 text-sm font-medium whitespace-nowrap hover:bg-accent'
    >
      {name}
    </Link>
  )
}
