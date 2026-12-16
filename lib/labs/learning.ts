/** A row of inputs, already scaled so that 0 is the middle of each axis. */
export type Row = readonly number[]

/** The constant first, then one weight for each input. */
export type Weights = readonly number[]

const score = (weights: Weights, row: Row): number =>
  row.reduce(
    (sum, input, index) => sum + input * (weights[index + 1] ?? 0),
    weights[0] ?? 0,
  )

/** Which side of the boundary a row falls on. */
export const isYes = (weights: Weights, row: Row): boolean =>
  score(weights, row) > 0

/**
 * One step of logistic regression by gradient descent: every example pulls the
 * boundary toward its own side, and the wrong ones pull hardest.
 */
export const trainStep = (
  weights: Weights,
  examples: readonly { row: Row; yes: boolean }[],
  rate: number,
): Weights => {
  const pulls = examples.map(({ row, yes }) => {
    const chance = 1 / (1 + Math.exp(-score(weights, row)))
    return { row, pull: chance - (yes ? 1 : 0) }
  })
  return weights.map((weight, index) => {
    const slope = pulls.reduce(
      (sum, { row, pull }) =>
        sum + pull * (index === 0 ? 1 : (row[index - 1] ?? 0)),
      0,
    )
    return weight - (rate * slope) / examples.length
  })
}

/** The weights before training and after each step. */
export const trainLog = (
  start: Weights,
  examples: readonly { row: Row; yes: boolean }[],
  rate: number,
  steps: number,
): Weights[] =>
  Array.from({ length: steps }).reduce<Weights[]>(
    (log) => [...log, trainStep(log.at(-1) ?? start, examples, rate)],
    [start],
  )

export type Point = { x: number; y: number }

/**
 * The curve with `bends` powers of x that passes closest to the points, by
 * least squares. `x` should be scaled to about -1 to 1. A tiny weight on the
 * diagonal keeps the sums solvable when there are as many powers as points.
 */
export const fitCurve = (
  points: readonly Point[],
  bends: number,
): ((x: number) => number) => {
  const size = bends + 1
  const rows = Array.from({ length: size }, (_, a) => [
    ...Array.from(
      { length: size },
      (_, b) =>
        points.reduce((sum, { x }) => sum + x ** (a + b), 0) +
        (a === b ? 1e-9 : 0),
    ),
    points.reduce((sum, { x, y }) => sum + y * x ** a, 0),
  ])
  for (let column = 0; column < size; column += 1) {
    const order = rows
      .map((row, index) => ({ index, value: Math.abs(row[column] ?? 0) }))
      .filter(({ index }) => index >= column)
      .sort((a, b) => b.value - a.value)
    const pivot = order[0]?.index ?? column
    const top = rows[pivot] ?? []
    rows[pivot] = rows[column] ?? []
    rows[column] = top
    rows.forEach((row, index) => {
      if (index === column) return
      const share = (row[column] ?? 0) / (top[column] ?? 1)
      rows[index] = row.map((value, at) => value - share * (top[at] ?? 0))
    })
  }
  const powers = rows.map((row, at) => (row[size] ?? 0) / (row[at] ?? 1))
  return (x) => powers.reduce((sum, power, at) => sum + power * x ** at, 0)
}

/** How far the curve is from the points, on average, in the unit of y. */
export const averageMiss = (
  curve: (x: number) => number,
  points: readonly Point[],
): number =>
  points.reduce((sum, { x, y }) => sum + Math.abs(curve(x) - y), 0) /
  points.length
