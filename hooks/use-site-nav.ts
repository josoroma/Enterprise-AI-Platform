import { usePathname } from 'next/navigation'

import type { SiteNavItem } from '@/lib/site/types'
import { navCurrent } from '@/lib/site/utils'

/** The `aria-current` value of a main link on this page. */
export const useSiteNav = (item: SiteNavItem) => navCurrent(item, usePathname())
