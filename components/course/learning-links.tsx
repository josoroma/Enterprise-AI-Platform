import { ExternalLink } from '@/components/layout/external-link'
import type { LearningLink } from '@/lib/content/schema'
import { COURSE_TEXT } from '@/lib/course/constants'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { SITE_TEXT } from '@/lib/site/constants'

type LearningLinksProps = { links: LearningLink[]; locale: Locale }

/** Where to go on studying, outside this site. */
export const LearningLinks = ({ links, locale }: LearningLinksProps) => (
  <section aria-labelledby='learning-title' className='mt-20 border-t pt-10'>
    <h2
      id='learning-title'
      className='text-2xl font-semibold tracking-tight text-balance'
    >
      {COURSE_TEXT.keepLearning[locale]}
    </h2>
    <ul className='mt-8 grid grid-cols-1 gap-x-16 gap-y-8 md:grid-cols-2'>
      {links.map((link) => (
        <li key={link.url}>
          <ExternalLink
            href={link.url}
            locale={locale}
            className='-my-2 inline-block max-w-full py-2 text-lg'
          >
            <span lang={link.lang}>{link.title[locale]}</span>
          </ExternalLink>
          <p className='mt-1 text-sm text-muted-foreground'>
            {link.publisher}.{' '}
            {fillText(SITE_TEXT.accessed[locale], {
              day: formatDay(link.accessed, locale),
            })}
          </p>
          <p className='mt-2 max-w-[58ch] leading-relaxed text-pretty'>
            {link.note[locale]}
          </p>
        </li>
      ))}
    </ul>
  </section>
)
