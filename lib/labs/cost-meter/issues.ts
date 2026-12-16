import { formatNumber } from '@/lib/format/utils'
import { LOCALES } from '@/lib/i18n/constants'
import { compareWays, startMeter } from '@/lib/labs/cost-meter/utils'
import { unmet } from '@/lib/labs/rules'
import type { CostMeterSpec } from '@/lib/labs/schema'

/** The volume the reader looks for, with everything as the lab opens. */
export const answerAtStart = (spec: CostMeterSpec): number | undefined =>
  compareWays(spec, startMeter(spec)).win

/** The whole number: 270,000 does not say 70,000. */
const says = (text: string, number: string): boolean =>
  new RegExp(`(?<![\\d.,])${number}(?![.,]?\\d)`).test(text)

export const costMeterIssues = (spec: CostMeterSpec): string[] => {
  const win = answerAtStart(spec)
  return unmet([
    [
      win !== undefined && win > 0 && win !== spec.volume.start,
      'The plan starts to win at a volume that is not 0 or the first one shown',
    ],
    [
      win !== undefined &&
        LOCALES.every((locale) =>
          says(spec.finding[locale], formatNumber(win, locale)),
        ),
      'The finding gives the volume that the lab works out',
    ],
  ])
}
