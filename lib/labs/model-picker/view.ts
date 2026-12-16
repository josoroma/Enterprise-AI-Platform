import { formatNumber } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  MAX_QUALITY,
  MEASURE_TEXT,
  MODEL_PICKER_TEXT as TEXT,
} from '@/lib/labs/model-picker/constants'
import {
  explainAnswer,
  explainOut,
  readScene,
  sayMonth,
  sayNeed,
} from '@/lib/labs/model-picker/readings'
import type {
  Limit,
  PickerState,
  PickerView,
  RowView,
  Scene,
  Switchable,
} from '@/lib/labs/model-picker/types'
import {
  canCache,
  monthOf,
  nextJob,
  paceOf,
  setScene,
} from '@/lib/labs/model-picker/utils'
import type { ModelPickerSpec } from '@/lib/labs/schema'

const LIMITS: readonly Limit[] = ['context', 'seconds']

const viewNeeds = (
  { spec, job, current }: Scene,
  locale: Locale,
): PickerView['needs'] => {
  const features: Switchable[] = spec.features.map(({ id }) => ({
    kind: 'feature',
    feature: id,
  }))
  const limits: Switchable[] = LIMITS.filter(
    (kind) => job.needs[kind] !== undefined,
  ).map((kind) => ({ kind }))
  return [...features, ...limits].map((need) => ({
    id: need.kind === 'feature' ? `feature-${need.feature}` : need.kind,
    need,
    label: sayNeed(spec, need, locale),
    isOn:
      need.kind === 'feature'
        ? current.features.includes(need.feature)
        : current.limits.includes(need.kind),
  }))
}

const viewRows = (scene: Scene, locale: Locale): RowView[] => {
  const { spec, job, current, candidates, choice, verdict } = scene
  // Without the cache, so turning it on makes the bars shorter.
  const highest = Math.max(
    ...candidates.map((item) => monthOf(item, job.load, false)),
  )
  return candidates.map((item) => {
    const month = monthOf(item, job.load, current.isCached)
    const isRight = verdict?.kind === 'right'
    const reason = explainOut(scene, item, locale)
    return {
      id: item.id,
      name: pick(item.name, locale),
      quality: item.quality,
      month: sayMonth(month, spec.measure, locale),
      share: month / highest,
      isOut: reason !== null,
      note: reason ?? explainAnswer(scene, item, locale),
      verdict:
        verdict && item === choice ? (isRight ? 'right' : 'wrong') : null,
    }
  })
}

export const viewPicker = (
  spec: ModelPickerSpec,
  state: PickerState,
  locale: Locale,
): PickerView => {
  const scene = setScene(spec, state)
  const { job, current, candidates } = scene
  const { fresh = 0, repeated = 0 } = job.load
  const say = (text: Localized, values = {}) =>
    fillText(pick(text, locale), values)
  const isDone = (id: string) => state.solved.includes(id)
  const isOver = spec.jobs.every(({ id }) => isDone(id))
  const following = nextJob(spec, state)

  return {
    cases: spec.jobs.map(({ id, label, text }) => ({
      id,
      text: say(TEXT.jobText, {
        label: pick(label, locale),
        text: pick(text, locale),
      }),
      isDone: isDone(id),
    })),
    needs: viewNeeds(scene, locale),
    quality: {
      value: current.quality,
      display: say(TEXT.minimumOf, {
        value: current.quality,
        max: MAX_QUALITY,
      }),
    },
    heading: say(MEASURE_TEXT[spec.measure].heading[paceOf(job.load)]),
    rows: viewRows(scene, locale),
    above: candidates.filter(({ quality }) => quality >= current.quality)
      .length,
    choice: current.choice,
    cache: canCache(candidates, job.load)
      ? {
          help: say(TEXT.cacheHelp, {
            sent: formatNumber(fresh + repeated, locale),
            repeated: formatNumber(repeated, locale),
          }),
          isOn: current.isCached,
        }
      : null,
    canAnswer: current.choice !== null && !current.isAnswered,
    next: isDone(job.id)
      ? {
          jobId: following,
          label: pick(following ? TEXT.nextJob : LAB_TEXT.restart, locale),
        }
      : null,
    goal: {
      reached: isOver,
      text: isOver
        ? pick(spec.finding, locale)
        : say(spec.jobs.length === 1 ? TEXT.goalOfOne : TEXT.goal),
    },
    reading: readScene(scene, locale),
  }
}
