import type { ReactNode } from 'react'

import { SiteDocument } from '@/components/layout/site-document'
import { SiteFrame } from '@/components/layout/site-frame'
import { siteMetadata } from '@/lib/site/utils'

type EnglishLayoutProps = { children: ReactNode }

export const metadata = siteMetadata('en')

const EnglishLayout = ({ children }: EnglishLayoutProps) => (
  <SiteDocument locale='en'>
    <SiteFrame locale='en'>{children}</SiteFrame>
  </SiteDocument>
)

export default EnglishLayout
