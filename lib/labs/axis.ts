/** Room for the last digits of a division: 0.3 / 0.1 is a little under 3. */
const ROUNDING = 1e-9

/** The first of 1, 2, 5, 10, 20… that is as long as this or longer. */
export const roundStep = (least: number): number => {
  const power = 10 ** Math.floor(Math.log10(least))
  const size = [1, 2, 5].find((item) => item >= least / power - ROUNDING) ?? 10
  return size * power
}

/** Round numbers along an axis, six at most, and the decimals they need. */
export const axisTicks = ({
  min,
  max,
}: {
  min: number
  max: number
}): { values: number[]; decimals: number } => {
  const step = roundStep((max - min) / 5)
  const first = Math.ceil(min / step - ROUNDING)
  const last = Math.floor(max / step + ROUNDING)
  return {
    values: Array.from({ length: last - first + 1 }, (_, index) =>
      Number(((first + index) * step).toPrecision(12)),
    ),
    decimals: Math.max(0, -Math.floor(Math.log10(step) + ROUNDING)),
  }
}
