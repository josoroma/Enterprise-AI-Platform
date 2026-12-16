import { monthOf, ruledOut } from '@/lib/labs/model-picker/utils'
import { onlyLowest, unmet } from '@/lib/labs/rules'
import type { ModelPickerSpec } from '@/lib/labs/schema'

/** The place of the candidate to choose in each job, or undefined in a tie. */
export const picksOf = ({ candidates, jobs }: ModelPickerSpec) =>
  jobs.map(({ load, needs }) => {
    const fits = candidates.map((item) => ruledOut(item, needs).length === 0)
    const [plain = [], cached = []] = [false, true].map((isCached) =>
      candidates.map((item) => monthOf(item, load, isCached)),
    )
    // `onlyLowest` gives nobody when every candidate is at Infinity.
    const winnerOf = (months: readonly number[]) =>
      onlyLowest(months.map((month, at) => (fits[at] ? month : Infinity)))
    const winner = winnerOf(plain)
    return {
      winner: winner === winnerOf(cached) ? winner : undefined,
      lowest: onlyLowest(plain),
      isSomeoneOut: fits.includes(false) && fits.includes(true),
    }
  })

export const modelPickerIssues = (spec: ModelPickerSpec): string[] => {
  const picks = picksOf(spec)
  return unmet([
    [
      picks.every(
        ({ winner, isSomeoneOut }) => winner !== undefined && isSomeoneOut,
      ),
      'In every job someone is ruled out, and one of the rest has the lowest bar, with or without the cache',
    ],
    [
      picks.some(({ winner, lowest }) => winner !== lowest),
      'In some job the lowest bar of all belongs to a candidate that is ruled out',
    ],
  ])
}
