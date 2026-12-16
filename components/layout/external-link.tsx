import type { ReactNode } from 'react'

import { ExternalIcon } from '@/components/ui/external-icon'
import { cn } from '@/lib/design/cn'
import { TEXT_LINK } from '@/lib/design/styles'
import type { Locale } from '@/lib/i18n/types'
import { SITE_TEXT } from '@/lib/site/constants'

type ExternalLinkProps = {
  href: string
  locale: Locale
  className?: string
  children: ReactNode
}

/** A link to another site. It opens in a new tab and says so. */
export const ExternalLink = ({
  href,
  locale,
  className,
  children,
}: ExternalLinkProps) => (
  <a
    href={href}
    target='_blank'
    rel='noopener'
    className={cn(TEXT_LINK, className)}
  >
    {children}
    {/* The no-break character keeps the icon on the line of the last word. */}
    <span className='whitespace-nowrap'>
      {'\uFEFF'}
      <ExternalIcon className='ml-1 inline size-3.5 align-[-0.1em]' />
    </span>
    <span className='sr-only'> {SITE_TEXT.newTab[locale]}</span>
  </a>
)
