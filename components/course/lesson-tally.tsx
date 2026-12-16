import type { ModuleRef } from '@/lib/catalog/types'
import { readyLessons } from '@/lib/catalog/utils'
import { partText } from '@/lib/course/utils'
import { cn } from '@/lib/design/cn'
import type { Locale } from '@/lib/i18n/types'

type LessonTallyProps = { unit: ModuleRef; locale: Locale }

/** One tick per lesson of a module, filled when the lesson is written. */
export const LessonTally = ({ unit, locale }: LessonTallyProps) => {
  const ready = readyLessons([unit]).length
  return (
    <span className='flex items-center gap-4'>
      <span aria-hidden className='hidden gap-1 sm:flex'>
        {unit.lessons.map((lesson) => (
          <span
            key={lesson.lessonId}
            className={cn(
              'h-4 w-1.5 rounded-full border border-transparent',
              lesson.minutes === null
                ? 'bg-foreground/15'
                : 'bg-signal forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none',
            )}
          />
        ))}
      </span>
      <span className='w-16 text-right text-sm text-muted-foreground tabular-nums'>
        {partText(ready, unit.lessons.length, locale)}
      </span>
    </span>
  )
}
