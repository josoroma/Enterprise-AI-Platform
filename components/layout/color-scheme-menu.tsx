import { ColorSchemeControl } from '@/components/layout/color-scheme-control'
import { Button } from '@/components/ui/button'
import { ContrastIcon } from '@/components/ui/contrast-icon'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import type { Locale } from '@/lib/i18n/types'
import { SITE_TEXT } from '@/lib/site/constants'

type ColorSchemeMenuProps = { locale: Locale }

/** The color scheme control behind one button, for the wide header. */
export const ColorSchemeMenu = ({ locale }: ColorSchemeMenuProps) => (
  <Popover>
    <PopoverTrigger
      aria-label={SITE_TEXT.appearance[locale]}
      render={<Button variant='ghost' size='icon' />}
    >
      <ContrastIcon className='size-5' />
    </PopoverTrigger>
    <PopoverContent
      align='end'
      aria-label={SITE_TEXT.appearance[locale]}
      className='min-w-fit'
    >
      <ColorSchemeControl locale={locale} />
    </PopoverContent>
  </Popover>
)
