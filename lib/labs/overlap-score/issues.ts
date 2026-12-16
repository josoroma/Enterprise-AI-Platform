import { LOCALES } from '@/lib/i18n/constants'
import { answersOf, itemsOf, rougeOne } from '@/lib/labs/overlap-score/utils'
import { unmet } from '@/lib/labs/rules'
import type { OverlapScoreSpec } from '@/lib/labs/schema'

export const overlapScoreIssues = (spec: OverlapScoreSpec): string[] => {
  const views = LOCALES.map((locale) => {
    const items = itemsOf(spec, locale)
    const { trap, punished } = answersOf(spec, locale)
    const score = (id: string | undefined) =>
      rougeOne(
        spec.reference[locale],
        items.find((item) => item.id === id)?.text ?? '',
      ).score
    return { trap, punished, gap: score(trap) - score(punished) }
  })
  return unmet([
    [
      views.every(({ trap, punished }) => trap && punished),
      'In both editions, one bad text has the top ROUGE and one good text the lowest of the good ones',
    ],
    [
      new Set(views.map(({ trap, punished }) => `${trap} ${punished}`)).size ===
        1,
      'Both editions point to the same two texts',
    ],
    [
      views.every(({ gap }) => gap >= 0.3),
      'ROUGE puts the bad one at least 0.3 above the good one',
    ],
  ])
}
