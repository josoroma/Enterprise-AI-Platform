import { RichText } from '@/components/lesson/rich-text'
import type { Lesson, Source } from '@/lib/content/schema'
import type { Locale } from '@/lib/i18n/types'

type LessonTakeawaysProps = {
  lesson: Lesson
  sources: Source[]
  locale: Locale
}

export const LessonTakeaways = ({
  lesson,
  sources,
  locale,
}: LessonTakeawaysProps) => (
  <ul className='mt-6 max-w-184'>
    {lesson.takeaways.map((takeaway) => (
      <li
        key={takeaway[locale]}
        className='border-b py-4 text-xl leading-relaxed text-pretty first:pt-0 last:border-b-0 last:pb-0'
      >
        <RichText
          text={takeaway[locale]}
          terms={lesson.terms}
          sources={sources}
          locale={locale}
        />
      </li>
    ))}
  </ul>
)
