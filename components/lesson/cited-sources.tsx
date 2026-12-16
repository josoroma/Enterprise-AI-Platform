import { ExternalLink } from '@/components/layout/external-link'
import type { Source } from '@/lib/content/schema'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LESSON_TEXT } from '@/lib/lesson/constants'
import { sourceAnchor } from '@/lib/lesson/utils'
import { SITE_TEXT } from '@/lib/site/constants'

type CitedSourcesProps = {
  /** In the order that numbers the citations. */
  sources: Source[]
  locale: Locale
}

/** Links open a new tab, so the reader keeps the answers given on this page. */
export const CitedSources = ({ sources, locale }: CitedSourcesProps) => (
  <ol className='mt-5 grid list-decimal grid-cols-[minmax(0,1fr)] gap-1 pl-7 marker:font-mono marker:text-sm'>
    {sources.map((source) => (
      <li
        key={source.id}
        id={sourceAnchor(source.id)}
        className='max-w-[68ch] rounded-lg py-2 pl-2 leading-relaxed target:bg-signal/10'
      >
        {/* The area to press covers every line of a title that wraps. */}
        <div className='relative w-fit'>
          <ExternalLink
            href={source.url}
            locale={locale}
            className='break-words after:absolute after:inset-x-0 after:-inset-y-2.5'
          >
            <span lang={source.lang ?? 'en'}>{source.title}</span>
          </ExternalLink>
        </div>
        <p className='text-sm leading-relaxed'>
          {source.publisher}.{' '}
          {source.published
            ? `${fillText(LESSON_TEXT.published[locale], {
                day: formatDay(source.published, locale),
              })} `
            : null}
          {fillText(SITE_TEXT.accessed[locale], {
            day: formatDay(source.accessed, locale),
          })}
        </p>
      </li>
    ))}
  </ol>
)
