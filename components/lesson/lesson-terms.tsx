import { RichText } from '@/components/lesson/rich-text'
import type { Source, Term } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'
import { LESSON_TEXT } from '@/lib/lesson/constants'

type LessonTermsProps = { terms: Term[]; sources: Source[]; locale: Locale }

export const LessonTerms = ({ terms, sources, locale }: LessonTermsProps) => {
  const other: Locale = locale === 'es' ? 'en' : 'es'
  return (
    <dl className='mt-6'>
      {terms.map((term) => (
        <div
          key={term.id}
          className='grid gap-x-8 gap-y-1 border-b py-4 last:border-b-0 sm:grid-cols-[minmax(0,14rem)_minmax(0,1fr)]'
        >
          <dt className='text-lg leading-snug font-semibold text-pretty'>
            {term.term[locale]}
            {term.term[other] === term.term[locale] ? null : (
              <span className='mt-1 block text-sm font-normal text-muted-foreground'>
                {LESSON_TEXT.translation[locale]}:{' '}
                <span lang={other}>{term.term[other]}</span>
              </span>
            )}
          </dt>
          <dd className='max-w-[62ch] leading-relaxed text-pretty'>
            <RichText
              text={term.definition[locale]}
              terms={[]}
              sources={sources}
              locale={locale}
            />
          </dd>
        </div>
      ))}
    </dl>
  )
}
