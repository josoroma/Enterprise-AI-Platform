import type {
  Block,
  ExamQuestion,
  Lesson,
  Question,
  Source,
} from '@/lib/content/schema'
import type { RichNode } from '@/lib/content/types'
import type { Localized } from '@/lib/i18n/types'

const MARKUP =
  /\*\*(?<strong>.+?)\*\*|`(?<code>[^`]+)`|\[\[(?<term>[a-z0-9-]+)\|(?<shown>[^\]]+)\]\]|\[\^(?<cite>[a-z0-9-]+)\]/g

/** Reads `**strong**`, `` `code` ``, `[[term|shown]]` and `[^source]`. */
export const parseRichText = (text: string): RichNode[] => {
  const nodes: RichNode[] = []
  let end = 0
  for (const match of text.matchAll(MARKUP)) {
    if (match.index > end)
      nodes.push({ kind: 'text', text: text.slice(end, match.index) })
    const { strong, code, term, shown, cite } = match.groups ?? {}
    if (strong) nodes.push({ kind: 'strong', text: strong })
    else if (code) nodes.push({ kind: 'code', text: code })
    else if (term && shown)
      nodes.push({ kind: 'term', termId: term, text: shown })
    else if (cite) nodes.push({ kind: 'cite', sourceId: cite })
    end = match.index + match[0].length
  }
  if (end < text.length) nodes.push({ kind: 'text', text: text.slice(end) })
  return nodes
}

/** The words of a string without its markup, for titles and labels. */
export const plainText = (text: string): string =>
  parseRichText(text)
    .map((node) => ('text' in node ? node.text : ''))
    .join('')

/** Every text of a question, in reading order. */
export const questionTexts = (
  question: Question | ExamQuestion,
): Localized[] => [
  question.prompt,
  ...('hint' in question && question.hint ? [question.hint] : []),
  ...question.options.flatMap((option) => [option.text, option.why]),
]

const blockTexts = (block: Block): Localized[] => {
  switch (block.kind) {
    case 'text':
      return [block.body]
    case 'list':
      return block.items
    case 'callout':
      return [block.title, block.body]
    case 'table':
      return [block.caption, ...block.columns, ...block.rows.flat()]
    case 'figure':
    case 'code':
      return [block.caption]
    case 'lab':
      return []
    case 'check':
      return questionTexts(block.question)
  }
}

/** Every reader-facing string of a lesson, in reading order. */
export const lessonTexts = (lesson: Lesson): Localized[] => [
  lesson.title,
  lesson.summary,
  ...lesson.objectives.map((objective) => objective.text),
  ...lesson.sections.flatMap((section) => [
    section.title,
    ...section.blocks.flatMap(blockTexts),
  ]),
  ...lesson.takeaways,
  ...lesson.terms.flatMap((term) => [term.term, term.definition]),
  ...[...lesson.practice, ...lesson.quiz].flatMap(questionTexts),
  ...lesson.flashcards.flatMap((card) => [card.front, card.back]),
]

/** The ids of the sources these texts cite, each one once. */
export const citedIds = (texts: string[]): Set<string> =>
  new Set(
    texts
      .flatMap(parseRichText)
      .flatMap((node) => (node.kind === 'cite' ? [node.sourceId] : [])),
  )

/** The sources these texts cite, in the order they first appear. */
export const sourcesIn = (texts: string[], sources: Source[]): Source[] =>
  [...citedIds(texts)].flatMap(
    (id) => sources.find((source) => source.id === id) ?? [],
  )

/** The sources a lesson cites, in the order they first appear. */
export const citedSources = (lesson: Lesson, sources: Source[]): Source[] =>
  sourcesIn(
    lessonTexts(lesson).map((text) => text.es),
    sources,
  )

/**
 * How many of `total` questions each area gets for its weight, by largest
 * remainder: everyone gets the whole part of its share, and the questions left
 * go one each to the largest fractions. Between equal fractions, the area
 * listed first wins. It counts in whole numbers, so no rounding error decides.
 */
export const questionsPerArea = (
  total: number,
  areas: { id: string; weight: number }[],
): Record<string, number> => {
  const sum = areas.reduce((all, area) => all + area.weight, 0)
  const shares = areas.map(({ id, weight }) => ({
    id,
    whole: Math.floor((total * weight) / sum),
    rest: (total * weight) % sum,
  }))
  const left = total - shares.reduce((all, share) => all + share.whole, 0)
  const favored = new Set(
    shares
      .toSorted((a, b) => b.rest - a.rest)
      .slice(0, left)
      .map((share) => share.id),
  )
  return Object.fromEntries(
    shares.map(({ id, whole }) => [id, whole + (favored.has(id) ? 1 : 0)]),
  )
}
