import { FigureHost } from '@/components/figures/figure-host'
import { LabHost } from '@/components/labs/lab-host'
import { LessonCallout } from '@/components/lesson/lesson-callout'
import { LessonCode } from '@/components/lesson/lesson-code'
import { LessonList } from '@/components/lesson/lesson-list'
import { LessonTable } from '@/components/lesson/lesson-table'
import { RichText } from '@/components/lesson/rich-text'
import { CheckQuestion } from '@/components/questions/check-question'
import type { Block, Source, Term } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'

type LessonBlockProps = {
  block: Block
  terms: Term[]
  sources: Source[]
  locale: Locale
}

export const LessonBlock = ({
  block,
  terms,
  sources,
  locale,
}: LessonBlockProps) => {
  const shared = { terms, sources, locale }
  switch (block.kind) {
    case 'text':
      return (
        <p className='max-w-[68ch] text-lg leading-relaxed text-pretty'>
          <RichText text={block.body[locale]} {...shared} />
        </p>
      )
    case 'list':
      return <LessonList block={block} {...shared} />
    case 'callout':
      return <LessonCallout block={block} {...shared} />
    case 'table':
      return <LessonTable block={block} {...shared} />
    case 'figure':
      return (
        <FigureHost
          figure={block.figure}
          caption={plainText(block.caption[locale])}
          locale={locale}
        />
      )
    case 'code':
      return <LessonCode block={block} locale={locale} />
    case 'lab':
      return <LabHost lab={block.lab} locale={locale} />
    case 'check':
      return <CheckQuestion question={block.question} {...shared} />
  }
}
