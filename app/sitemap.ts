import { COURSES } from '@/lib/catalog/constants'
import { sitemapEntries } from '@/lib/site/utils'

export const dynamic = 'force-static'

const sitemap = () => sitemapEntries(COURSES)

export default sitemap
