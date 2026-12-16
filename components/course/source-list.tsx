import { ExternalLink } from '@/components/layout/external-link'
import type { Source } from '@/lib/content/schema'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { SITE_TEXT } from '@/lib/site/constants'

type SourceListProps = { sources: Source[]; locale: Locale }

export const SourceList = ({ sources, locale }: SourceListProps) => (
  <ul className='grid grid-cols-1 gap-x-16 md:grid-cols-2'>
    {sources.map((source) => (
      <li key={source.id} className='border-t py-4'>
        <ExternalLink
          href={source.url}
          locale={locale}
          className='-my-2.5 inline-block max-w-full py-2.5'
        >
          <span lang={source.lang ?? 'en'}>{source.title}</span>
        </ExternalLink>
        <p className='mt-1 text-sm leading-relaxed text-muted-foreground'>
          {source.publisher}.{' '}
          {fillText(SITE_TEXT.accessed[locale], {
            day: formatDay(source.accessed, locale),
          })}
        </p>
      </li>
    ))}
  </ul>
)
