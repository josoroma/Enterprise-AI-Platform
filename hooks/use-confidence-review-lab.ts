import { useState } from 'react'

import { formatNumber } from '@/lib/format/utils'
import { fillText } from '@/lib/i18n/utils'
import {
  CONFIDENCE_REVIEW_TEXT,
  KINDS,
  PER_GROUP,
} from '@/lib/labs/confidence-review/constants'
import type { Reach, Sample } from '@/lib/labs/confidence-review/types'
import {
  applyThresholds,
  chooseReach,
  chooseSample,
  isAtStart,
  runReview,
  sampleSize,
  setThreshold,
  startReview,
} from '@/lib/labs/confidence-review/utils'
import {
  readReview,
  viewAverage,
  viewGoal,
  viewMeter,
  viewNote,
  viewRows,
} from '@/lib/labs/confidence-review/view'
import type { LabProps } from '@/lib/labs/types'

/** Which fields are checked, the thresholds, and what they let through. */
export const useConfidenceReviewLab = ({
  spec,
  locale,
}: LabProps<'confidence-review'>) => {
  const [state, setState] = useState(() => startReview(spec))
  const run = runReview(spec, state)
  const say = KINDS[spec.by]
  return {
    sample: {
      label: fillText(say.sample[locale], {
        checked: formatNumber(sampleSize(spec), locale),
      }),
      value: state.sample,
      options: [
        {
          value: 'random' as const,
          label: CONFIDENCE_REVIEW_TEXT.random[locale],
        },
        {
          value: 'each' as const,
          label: fillText(say.each[locale], { some: PER_GROUP }),
        },
      ],
      onValueChange: (sample: Sample) => setState(chooseSample(state, sample)),
    },
    reach: {
      label: CONFIDENCE_REVIEW_TEXT.reach[locale],
      value: state.reach,
      options: [
        { value: 'all' as const, label: CONFIDENCE_REVIEW_TEXT.all[locale] },
        { value: 'own' as const, label: say.own[locale] },
      ],
      onValueChange: (reach: Reach) =>
        setState(chooseReach(spec, state, reach)),
    },
    average: viewAverage(spec, run, locale),
    rows: viewRows(run, state, locale),
    onThresholdChange: (id: string, threshold: number) =>
      setState((now) => setThreshold(now, id, threshold)),
    meter: viewMeter(spec, run, locale),
    reading: readReview(spec, state, run, locale),
    goal: viewGoal(spec, state, locale),
    note: viewNote(spec, locale),
    isUsed: state.isUsed,
    onUse: () => setState(applyThresholds(spec, state)),
    isAtStart: isAtStart(spec, state),
    onRestart: () => setState(startReview(spec)),
  }
}
