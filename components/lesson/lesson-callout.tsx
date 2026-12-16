import { CalloutIcon } from '@/components/lesson/callout-icon'
import { RichText } from '@/components/lesson/rich-text'
import type { Block, Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { CALLOUT_TEXT } from '@/lib/lesson/constants'

type LessonCalloutProps = {
  block: Extract<Block, { kind: 'callout' }>
  terms: Term[]
  sources: Source[]
  locale: Locale
}

/** An aside worth stopping for. The icon and the word say which kind. */
export const LessonCallout = ({
  block,
  terms,
  sources,
  locale,
}: LessonCalloutProps) => (
  <div className='max-w-184 border-l-4 border-signal py-1 pl-5 sm:pl-7'>
    <p className='flex items-center gap-2 text-sm font-medium text-signal'>
      <CalloutIcon tone={block.tone} className='size-5' />
      {CALLOUT_TEXT[block.tone][locale]}
    </p>
    <p className='mt-1.5 text-xl leading-snug font-semibold text-pretty'>
      <RichText
        text={block.title[locale]}
        terms={terms}
        sources={sources}
        locale={locale}
      />
    </p>
    <p className='mt-2 text-lg leading-relaxed text-pretty'>
      <RichText
        text={block.body[locale]}
        terms={terms}
        sources={sources}
        locale={locale}
      />
    </p>
  </div>
)
