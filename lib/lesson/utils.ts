import type { Lesson, Source } from '@/lib/content/schema'
import { plainText } from '@/lib/content/utils'
import type { Locale } from '@/lib/i18n/types'
import { LESSON_PARTS, PART_TEXT } from '@/lib/lesson/constants'
import type { OutlineEntry } from '@/lib/lesson/types'

/*
 * Ids from a lesson get a prefix, so a section called "quiz" cannot take the
 * anchor of the quiz itself.
 */
export const sectionAnchor = (sectionId: string): string =>
  `section-${sectionId}`

export const sourceAnchor = (sourceId: string): string => `source-${sourceId}`

/** The number a citation shows: its place in the list of cited sources. */
export const sourceNumber = (
  sources: Source[],
  sourceId: string,
): number | null => {
  const index = sources.findIndex((source) => source.id === sourceId)
  return index < 0 ? null : index + 1
}

/** What the reader can jump to, in page order. */
export const lessonOutline = (
  lesson: Lesson,
  sources: Source[],
  locale: Locale,
): OutlineEntry[] => [
  ...lesson.sections.map((section) => ({
    anchor: sectionAnchor(section.id),
    title: plainText(section.title[locale]),
    kind: 'section' as const,
  })),
  ...LESSON_PARTS.filter(
    (part) => part !== 'sources' || sources.length > 0,
  ).map((part) => ({
    anchor: part,
    title: PART_TEXT[part][locale],
    kind: 'part' as const,
  })),
]

/**
 * The place being read: the last one inside the reading band, or none above the
 * first. Between two places nothing is inside it, so the mark stays where it
 * was. At the end of the page the last places can no longer reach the band:
 * there the one the reader followed a link to counts, and otherwise the last.
 */
export const currentAnchor = (
  anchors: string[],
  inBand: ReadonlySet<string>,
  previous: string | null,
  page: { atStart: boolean; atEnd: boolean; followed: string },
): string | null => {
  if (page.atStart) return null
  const inside = anchors.findLastIndex((anchor) => inBand.has(anchor))
  if (page.atEnd) {
    const beyond = anchors.slice(inside + 1)
    const followed = beyond.find((anchor) => anchor === page.followed)
    return followed ?? anchors.at(-1) ?? null
  }
  return anchors[inside] ?? previous
}
