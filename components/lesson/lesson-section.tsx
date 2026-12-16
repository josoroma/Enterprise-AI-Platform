import { LessonBlock } from '@/components/lesson/lesson-block'
import type { Section, Source, Term } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { sectionAnchor } from '@/lib/lesson/utils'

type LessonSectionProps = {
  section: Section
  terms: Term[]
  sources: Source[]
  locale: Locale
}

export const LessonSection = ({
  section,
  terms,
  sources,
  locale,
}: LessonSectionProps) => {
  const anchor = sectionAnchor(section.id)
  return (
    <section id={anchor} aria-labelledby={`${anchor}-title`}>
      <h2
        id={`${anchor}-title`}
        className='max-w-[24ch] text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-4xl'
      >
        {plainText(section.title[locale])}
      </h2>
      <div className='mt-6 grid grid-cols-[minmax(0,1fr)] gap-6 sm:gap-7'>
        {section.blocks.map((block, index) => (
          <LessonBlock
            key={index}
            block={block}
            terms={terms}
            sources={sources}
            locale={locale}
          />
        ))}
      </div>
    </section>
  )
}
