import { formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  AIM,
  GROUP_BALANCE_TEXT as TEXT,
  START_SHARE,
  TRAINED_WITH,
} from '@/lib/labs/group-balance/constants'
import type { BalanceState } from '@/lib/labs/group-balance/types'
import { countFew, measureGroups } from '@/lib/labs/group-balance/utils'
import type { GroupBalanceSpec } from '@/lib/labs/schema'

type Shown = { spec: GroupBalanceSpec; state: BalanceState; locale: Locale }

const percent = (value: number): string => formatPercent(value / 100)

const readingOf = ({ isOpen, share, hasExtra }: BalanceState) => {
  if (!isOpen)
    return share === START_SHARE && !hasExtra ? TEXT.readStart : TEXT.readClosed
  if (hasExtra) return share === 0 ? TEXT.readNoExamples : TEXT.readExtra
  if (share === START_SHARE) return TEXT.readOpen
  if (share < START_SHARE) return TEXT.readFewer
  return measureGroups(share, false).many < AIM ? TEXT.readTrade : TEXT.readMore
}

const hintOf = ({ isOpen, share, hasExtra }: BalanceState) => {
  if (!isOpen) return TEXT.hintOpen
  if (hasExtra) return TEXT.hintMore
  return measureGroups(share, false).many < AIM
    ? TEXT.hintExtra
    : TEXT.hintExamples
}

/** Every text that depends on what the reader chose. */
export const describeBalance = ({ spec, state, locale }: Shown) => {
  const { share, hasExtra, isOpen, isSolved } = state
  const scores = measureGroups(share, hasExtra)
  const fewCount = countFew(share)
  const values = {
    many: spec.groups[0][locale],
    few: spec.groups[1][locale],
    people: spec.people[locale],
    extra: spec.extra[locale],
    all: percent(scores.all),
    manyScore: percent(scores.many),
    fewScore: percent(scores.few),
    before: percent(measureGroups(share, false).few),
  }
  const fill = (text: { es: string; en: string }, more = {}) =>
    fillText(text[locale], { ...values, ...more })
  const mark = (score: number) =>
    (score >= AIM ? TEXT.reaches : TEXT.misses)[locale]
  return {
    scores,
    display: percent(share),
    counts: {
      many: formatNumber(TRAINED_WITH - fewCount, locale),
      few: formatNumber(fewCount, locale),
    },
    reading: fill(readingOf(state)),
    goal: {
      reached: isSolved,
      text: isSolved ? spec.finding[locale] : fill(TEXT.goal),
      hint: fill(hintOf(state)),
    },
    pictures: {
      training: fill(TEXT.pictureTraining, {
        manyCount: TRAINED_WITH - fewCount,
        fewCount,
      }),
      crowd: fill(
        isOpen ? TEXT.pictureOpen : TEXT.pictureClosed,
        isOpen
          ? {
              manyCount: scores.many,
              fewCount: scores.few,
              manyMark: mark(scores.many),
              fewMark: mark(scores.few),
            }
          : { all: scores.all },
      ),
    },
  }
}
