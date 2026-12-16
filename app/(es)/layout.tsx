import type { ReactNode } from 'react'

import { SiteDocument } from '@/components/layout/site-document'
import { SiteFrame } from '@/components/layout/site-frame'
import { siteMetadata } from '@/lib/site/utils'

type SpanishLayoutProps = { children: ReactNode }

export const metadata = siteMetadata('es')

const SpanishLayout = ({ children }: SpanishLayoutProps) => (
  <SiteDocument locale='es'>
    <SiteFrame locale='es'>{children}</SiteFrame>
  </SiteDocument>
)

export default SpanishLayout
