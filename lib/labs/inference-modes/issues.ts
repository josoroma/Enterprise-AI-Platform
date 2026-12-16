import { bestMode } from '@/lib/labs/inference-modes/utils'
import { unmet } from '@/lib/labs/rules'
import type { InferenceModesSpec } from '@/lib/labs/schema'

export const inferenceModesIssues = ({
  limits,
  jobs,
}: InferenceModesSpec): string[] => {
  const best = jobs.map((job) => bestMode(job, limits))
  return unmet([
    [
      best.every((mode) => mode !== undefined),
      'For every job, one way arrives in time and costs less than the others',
    ],
    [
      new Set(best).size >= 3,
      'The jobs have three different best ways or more',
    ],
  ])
}
