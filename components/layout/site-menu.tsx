import { ColorSchemeControl } from '@/components/layout/color-scheme-control'
import { SiteNavLink } from '@/components/layout/site-nav-link'
import { Button } from '@/components/ui/button'
import { CrossIcon } from '@/components/ui/cross-icon'
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import { MenuIcon } from '@/components/ui/menu-icon'
import type { Locale } from '@/lib/i18n/types'
import { SITE_NAV, SITE_TEXT } from '@/lib/site/constants'

type SiteMenuProps = { locale: Locale }

/** What the header cannot fit on a narrow screen. */
export const SiteMenu = ({ locale }: SiteMenuProps) => (
  <Drawer side='right'>
    <DrawerTrigger
      aria-label={SITE_TEXT.openMenu[locale]}
      render={<Button variant='ghost' size='icon' />}
    >
      <MenuIcon className='size-6' />
    </DrawerTrigger>
    <DrawerContent className='border-r-0 border-l'>
      <div className='flex h-16 items-center justify-between border-b pr-2.5 pl-6'>
        <DrawerTitle className='font-semibold'>
          {SITE_TEXT.menu[locale]}
        </DrawerTitle>
        <DrawerClose
          aria-label={SITE_TEXT.closeMenu[locale]}
          render={<Button variant='ghost' size='icon' />}
        >
          <CrossIcon className='size-5' />
        </DrawerClose>
      </div>
      <div className='min-h-0 flex-1 overflow-y-auto px-6 py-4'>
        <nav aria-label={SITE_TEXT.mainNav[locale]}>
          <ul>
            {SITE_NAV.map((item) => (
              <li key={item.id} className='border-b'>
                <DrawerClose
                  render={<SiteNavLink item={item} locale={locale} />}
                  className='flex min-h-14 items-center text-lg font-medium aria-[current]:text-signal aria-[current]:underline aria-[current]:decoration-2 aria-[current]:underline-offset-8'
                />
              </li>
            ))}
          </ul>
        </nav>
        <div className='pt-8'>
          <ColorSchemeControl locale={locale} />
        </div>
      </div>
    </DrawerContent>
  </Drawer>
)
