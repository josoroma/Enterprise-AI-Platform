import {
  formatList,
  formatMoney,
  formatNumber,
  formatTime,
  lowerFirst,
} from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  LIMIT_TEXT,
  MEASURE_TEXT,
  MODEL_PICKER_TEXT as TEXT,
} from '@/lib/labs/model-picker/constants'
import type {
  Candidate,
  Measure,
  Reason,
  Scene,
  Switchable,
  Verdict,
} from '@/lib/labs/model-picker/types'
import {
  judge,
  monthOf,
  needsOf,
  paceOf,
  ruledOut,
} from '@/lib/labs/model-picker/utils'
import type { ModelPickerSpec } from '@/lib/labs/schema'

/** A month as each edition writes it: "36 dólares", "$36", "120 unidades". */
export const sayMonth = (
  month: number,
  measure: Measure,
  locale: Locale,
): string =>
  measure === 'cost'
    ? formatMoney(month, locale)
    : fillText(pick(month === 1 ? TEXT.oneUnit : TEXT.units, locale), {
        value: formatNumber(month, locale, Number.isInteger(month) ? 0 : 1),
      })

/** A need as its control says it. */
export const sayNeed = (
  { features }: ModelPickerSpec,
  need: Switchable,
  locale: Locale,
): string => {
  const label =
    need.kind === 'feature'
      ? features.find(({ id }) => id === need.feature)?.label
      : LIMIT_TEXT[need.kind].need
  return label ? pick(label, locale) : ''
}

/** Why a candidate is out, in its own numbers. */
const sayReason = (
  { spec: { features }, job }: Scene,
  candidate: Candidate,
  reason: Reason,
  isAsked: boolean,
  locale: Locale,
): string => {
  switch (reason.kind) {
    case 'feature': {
      const feature = features.find(({ id }) => id === reason.feature)
      return feature ? pick(feature.missing, locale) : ''
    }
    case 'context':
      return fillText(pick(LIMIT_TEXT.context.missing, locale), {
        value: formatNumber(candidate.context ?? 0, locale),
      })
    case 'seconds':
      return fillText(pick(LIMIT_TEXT.seconds.missing, locale), {
        value: formatTime(candidate.seconds ?? 0, 'second', locale),
      })
    case 'quality':
      return isAsked
        ? pick(TEXT.belowLine, locale)
        : fillText(pick(TEXT.belowMinimum, locale), {
            value: job.needs.quality,
          })
  }
}

/**
 * Why the drawing leaves a candidate out: the first need of the reader it
 * misses or, once an answer shows it, the first one of the job. The right
 * answer is never out, even when the reader asked for too much.
 */
export const explainOut = (
  scene: Scene,
  item: Candidate,
  locale: Locale,
): string | null => {
  const { job, asked, choice, verdict } = scene
  if (verdict?.kind === 'right' && item === choice) return null
  const [own] = ruledOut(item, asked)
  if (own) return sayReason(scene, item, own, true, locale)
  const [needed] = ruledOut(item, job.needs)
  const isShown =
    verdict?.kind === 'right' || (verdict?.kind === 'breaks' && item === choice)
  return needed && isShown
    ? sayReason(scene, item, needed, false, locale)
    : null
}

/** What the answer is worth, for the line under its bar. */
export const explainAnswer = (
  { spec, choice, verdict }: Scene,
  item: Candidate,
  locale: Locale,
): string | null => {
  if (item !== choice || !verdict || verdict.kind === 'breaks') return null
  const { best, beaten } = MEASURE_TEXT[spec.measure]
  return pick(verdict.kind === 'right' ? best : beaten, locale)
}

/** A name with a comma of its own needs something stronger between names. */
const listNames = (items: readonly Candidate[], locale: Locale): string => {
  const names = items.map(({ name }) => pick(name, locale))
  return names.some((name) => name.includes(','))
    ? names.join('; ')
    : formatList(names, locale)
}

/** Two months in one sentence say their unit once: "60", "34.08 dólares". */
const withoutUnit = (month: string): string => month.replace(/ .*/, '')

const readNeeds = (scene: Scene, locale: Locale): string[] => {
  const { spec, job, current, asked, candidates, left, out } = scene
  const say = (text: Localized, values = {}) =>
    fillText(pick(text, locale), { total: candidates.length, ...values })
  const isAsking =
    asked.features.length + current.limits.length + asked.quality > 0
  if (!isAsking) {
    const months = candidates.map((item) =>
      monthOf(item, job.load, current.isCached),
    )
    const inWords = (month: number) => sayMonth(month, spec.measure, locale)
    return [
      say(TEXT.start),
      say(MEASURE_TEXT[spec.measure].spread[paceOf(job.load)], {
        least: withoutUnit(inWords(Math.min(...months))),
        most: inWords(Math.max(...months)),
      }),
    ]
  }
  if (left.length === 0)
    return [
      say(
        asked.quality > job.needs.quality ? TEXT.nobodyByQuality : TEXT.nobody,
      ),
    ]
  if (out.length === 0) return [say(TEXT.allLeft)]
  return [
    say(left.length === 1 ? TEXT.oneLeft : TEXT.someLeft, {
      left: left.length,
      names: listNames(left, locale),
    }),
  ]
}

/** What the cache saves, with the best candidate left that has a price for it. */
const readCache = (
  { spec, job, current, candidates, left, out }: Scene,
  locale: Locale,
): string[] => {
  const item = [...left, ...out].find(({ price }) => price?.cached)
  if (!current.isCached || !item || !job.load.repeated) return []
  const inWords = (isCached: boolean) =>
    sayMonth(monthOf(item, job.load, isCached), spec.measure, locale)
  return [
    fillText(pick(TEXT.cached, locale), {
      name: pick(item.name, locale),
      before: withoutUnit(inWords(false)),
      after: inWords(true),
    }),
    ...(candidates.every(({ price }) => price?.cached)
      ? []
      : [pick(TEXT.uncached, locale)]),
  ]
}

/** What is missing from the controls when a wrong choice still looked good. */
const readMissing = (
  { spec, job, current, asked }: Scene,
  reason: Reason,
  item: Candidate,
  locale: Locale,
): string | null => {
  if (ruledOut(item, needsOf(job, current)).length > 0) return null
  return reason.kind === 'quality'
    ? fillText(pick(TEXT.minimumIsLow, locale), {
        needed: job.needs.quality,
        asked: asked.quality,
      })
    : fillText(pick(TEXT.needIsOff, locale), {
        need: sayNeed(spec, reason, locale),
      })
}

const readAnswer = (
  scene: Scene,
  item: Candidate,
  verdict: Verdict,
  locale: Locale,
): (string | null)[] => {
  const { spec, job, current, left, out } = scene
  const text = MEASURE_TEXT[spec.measure]
  const name = pick(item.name, locale)
  switch (verdict.kind) {
    case 'right': {
      const isMoreOut = left.some((one) => ruledOut(one, job.needs).length > 0)
      return [
        out.includes(item) ? pick(TEXT.rightButOut, locale) : null,
        pick(job.why, locale),
        isMoreOut ? pick(TEXT.askedTooLittle, locale) : null,
      ]
    }
    case 'higher':
      return [
        fillText(pick(text.higher, locale), { name }),
        out.some(
          (one) => judge(spec.candidates, job, current, one).kind === 'right',
        )
          ? pick(TEXT.otherIsOut, locale)
          : null,
      ]
    case 'breaks': {
      const reason = sayReason(scene, item, verdict.reason, false, locale)
      return [
        fillText(
          pick(verdict.isLower ? text.breaksForLess : TEXT.breaks, locale),
          { name, reason: lowerFirst(reason, locale) },
        ),
        readMissing(scene, verdict.reason, item, locale),
      ]
    }
  }
}

/** What the reader is seeing now, in two or three sentences. */
export const readScene = (scene: Scene, locale: Locale): string =>
  (scene.choice && scene.verdict
    ? readAnswer(scene, scene.choice, scene.verdict, locale)
    : [...readNeeds(scene, locale), ...readCache(scene, locale)]
  )
    .filter((sentence) => sentence !== null)
    .join(' ')
