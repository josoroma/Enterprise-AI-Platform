import { useEffect, useState } from 'react'

import { useLessMotion } from '@/hooks/use-less-motion'
import { fillText } from '@/lib/i18n/utils'
import {
  DIFFUSION_STEPS_TEXT,
  MAX_STEPS,
  MOMENTS,
  NOISES,
  PICTURES,
  START,
  STEP_MS,
} from '@/lib/labs/diffusion-steps/constants'
import type {
  DiffusionStepsGalleryProps,
  DiffusionStepsProcessProps,
  Noise,
} from '@/lib/labs/diffusion-steps/types'
import {
  advance,
  choosePair,
  describeGoal,
  describeKept,
  describePicture,
  goToStep,
  gridAfter,
  inkGrid,
  nameNoise,
  noiseLeft,
  pressButton,
  readDiffusion,
  showLeft,
} from '@/lib/labs/diffusion-steps/utils'
import type { LabProps } from '@/lib/labs/types'

/** The prompt, the noise, the step on screen and the pictures finished. */
export const useDiffusionStepsLab = ({
  spec: { prompts },
  locale,
}: LabProps<'diffusion-steps'>) => {
  const [state, setState] = useState(START)
  const isStill = useLessMotion()
  const { picture, noise, steps, isPlaying, kept } = state
  const text = DIFFUSION_STEPS_TEXT

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => setState(advance), STEP_MS)
    return () => clearInterval(timer)
  }, [isPlaying])

  const process: DiffusionStepsProcessProps = {
    inks: inkGrid(gridAfter(picture, noise, steps)),
    left: {
      label: text.left[locale],
      display: showLeft(steps),
      share: noiseLeft(steps),
    },
    moments: MOMENTS.map((moment) => ({
      id: String(moment),
      label: fillText(text.moment[locale], { step: moment }),
      inks: moment <= steps ? inkGrid(gridAfter(picture, noise, moment)) : null,
    })),
    description: describePicture(state, locale),
  }

  const gallery: DiffusionStepsGalleryProps = {
    title: text.finished[locale],
    noises: NOISES.map((id) => ({
      id,
      label: fillText(text.noiseName[locale], { noise: nameNoise(id) }),
    })),
    rows: PICTURES.map((row) => ({
      id: row,
      label: prompts[row][locale],
      places: NOISES.map((column) => {
        const copy = kept.find(
          (item) => item.picture === row && item.noise === column,
        )
        return {
          id: column,
          inks: copy ? inkGrid(gridAfter(row, column, copy.steps)) : null,
          isCurrent: row === picture && column === noise,
        }
      }),
    })),
    description: describeKept(kept, prompts, locale),
  }

  const buttonText = () => {
    if (isPlaying) return text.stop
    return steps === MAX_STEPS ? text.again : text.remove
  }

  return {
    prompt: {
      value: picture,
      options: PICTURES.map((id) => ({ id, text: prompts[id][locale] })),
      onValueChange: (id: string) => {
        const next = PICTURES.find((item) => item === id)
        if (next) setState((current) => choosePair(current, { picture: next }))
      },
    },
    noise: {
      value: noise,
      options: NOISES.map((id) => ({ value: id, label: nameNoise(id) })),
      onValueChange: (next: Noise) =>
        setState((current) => choosePair(current, { noise: next })),
    },
    process,
    stepper: {
      step: steps,
      max: MAX_STEPS,
      display: fillText(text.stepOf[locale], { step: steps, steps: MAX_STEPS }),
      onStepChange: (next: number) =>
        setState((current) => goToStep(current, next)),
    },
    button: {
      label: buttonText()[locale],
      onPress: () => setState((current) => pressButton(current, isStill)),
    },
    gallery,
    goal: describeGoal(kept, prompts, locale),
    reading: readDiffusion(state, prompts, locale),
  }
}
