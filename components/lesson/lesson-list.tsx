import { RichText } from '@/components/lesson/rich-text'
import type { Block, Source, Term } from '@/lib/content/schema'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'

type LessonListProps = {
  block: Extract<Block, { kind: 'list' }>
  terms: Term[]
  sources: Source[]
  locale: Locale
}

export const LessonList = ({
  block,
  terms,
  sources,
  locale,
}: LessonListProps) => {
  const items = block.items.map((item) => (
    <li key={item[locale]} className='pl-2 text-pretty'>
      <RichText
        text={item[locale]}
        terms={terms}
        sources={sources}
        locale={locale}
      />
    </li>
  ))
  const style =
    'grid max-w-[68ch] gap-3 pl-6 text-lg leading-relaxed marker:text-signal'
  return block.ordered ? (
    <ol className={cn('list-decimal marker:font-mono marker:text-base', style)}>
      {items}
    </ol>
  ) : (
    <ul className={cn('list-disc', style)}>{items}</ul>
  )
}
