import { useMemo, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { formatNumber } from '@/lib/format/utils'
import { LOCALES } from '@/lib/i18n/constants'
import { fillText } from '@/lib/i18n/utils'
import {
  FRAMES,
  MERGE_TRANSITION,
  SAVED_TOKENIZER,
  STILL_TRANSITION,
  TOKEN_SPLITTER_TEXT,
} from '@/lib/labs/token-splitter/constants'
import type { TokenSplitterView } from '@/lib/labs/token-splitter/types'
import {
  describeDrawing,
  describeGoal,
  describeStep,
  drawStep,
  loadTokenizer,
  measureStep,
  splitText,
} from '@/lib/labs/token-splitter/utils'
import type { LabProps } from '@/lib/labs/types'

const { merges, ids, words } = loadTokenizer(SAVED_TOKENIZER)

/** The text under study, how many of its merges have run and what that shows. */
export const useTokenSplitterLab = ({
  spec: { samples },
  locale,
}: LabProps<'token-splitter'>): TokenSplitterView => {
  const [text, setText] = useState(samples[0]?.text[locale] ?? '')
  const [picked, setPicked] = useState(0)
  const [atEnd, setAtEnd] = useState(false)
  const still = useLessMotion()
  const split = useMemo(() => splitText(text, merges), [text])
  const steps = split.stages.length - 1
  // Whoever went to the final tokens keeps seeing them in the next text, so
  // two texts can be compared without moving the slider again.
  const step = atEnd ? steps : picked
  const sample = samples.find((item) => item.text[locale] === text)

  const onTextChange = (next: string) => {
    setText(next)
    setPicked(0)
  }

  const onStepChange = (next: number) => {
    setPicked(next)
    setAtEnd(next > 0 && next === steps)
  }

  return {
    drawing: {
      text,
      narrow: drawStep(split, step, ids, FRAMES.narrow),
      wide: drawStep(split, step, ids, FRAMES.wide),
      description: describeDrawing(split, step, ids, locale),
      transition: still ? STILL_TRANSITION : MERGE_TRANSITION,
    },
    legend: fillText(TOKEN_SPLITTER_TEXT.legend[locale], {
      size: formatNumber(ids.size, locale),
    }),
    stats: measureStep(split, step, locale),
    stepper: {
      step,
      max: steps,
      display: fillText(TOKEN_SPLITTER_TEXT.stepOf[locale], { step, steps }),
      onStepChange,
    },
    samples: {
      value: sample?.id ?? '',
      options: samples.map(({ id, label }) => ({
        value: id,
        label: label[locale],
      })),
      onValueChange: (id) => {
        const chosen = samples.find((item) => item.id === id)
        if (chosen) onTextChange(chosen.text[locale])
      },
    },
    field: {
      value: text,
      lang: sample?.inOtherLanguage
        ? LOCALES.find((language) => language !== locale)
        : undefined,
      onValueChange: onTextChange,
    },
    goal: describeGoal(split, step, locale),
    reading: describeStep(split, step, ids, locale),
    simulated: fillText(TOKEN_SPLITTER_TEXT.simulated[locale], {
      words: formatNumber(words, locale),
    }),
  }
}
