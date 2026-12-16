import { CitedSources } from '@/components/lesson/cited-sources'
import type { Lesson, Source } from '@/lib/content/schema'
import { formatDay } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LESSON_TEXT } from '@/lib/lesson/constants'

type LessonSourcesProps = {
  /** In the order that numbers the citations. */
  sources: Source[]
  reviewed: Lesson['reviewed']
  locale: Locale
}

export const LessonSources = ({
  sources,
  reviewed,
  locale,
}: LessonSourcesProps) => (
  <>
    <p className='mt-3 leading-relaxed'>
      {fillText(LESSON_TEXT.reviewed[locale], {
        day: formatDay(reviewed, locale),
      })}
    </p>
    <CitedSources sources={sources} locale={locale} />
  </>
)
