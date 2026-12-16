import type {
  Column,
  Frame,
  Lane,
  Lesson,
  Piles,
  Place,
  Strip,
} from '@/lib/labs/dataset-curator/types'
import { wrapLines } from '@/lib/labs/text'

const WIDTHS: readonly [letters: RegExp, width: number][] = [
  [/[ijlI.,' ]/, 0.27],
  [/[tfr]/, 0.37],
  [/[mwMW]/, 0.87],
  [/[A-Z]/, 0.64],
]

/** How wide a text is, in units, measured on the letters of the site's font. */
export const estimateWidth = (text: string, size: number): number =>
  size *
  [...text].reduce(
    (sum, letter) =>
      sum + (WIDTHS.find(([letters]) => letters.test(letter))?.[1] ?? 0.56),
    0,
  )

/** In as few lines as the column can hold, or else with a word on each. */
const wrapLabel = (
  label: string,
  { width, lane, label: { size, lines } }: Frame,
  n: number,
): string[] => {
  const longest = Math.max(...label.split(/\s+/).map(({ length }) => length))
  const ways = Array.from({ length: label.length - longest + 1 }, (_, cut) =>
    wrapLines(label, label.length - cut, Infinity),
  ).filter(({ length }) => length <= lines)
  const fits = (way: string[]) =>
    way.every((line) => estimateWidth(line, size) <= width / n - lane.gap)
  return ways.find(fits) ?? ways.at(-1) ?? [label]
}

/**
 * The middle of each column. The wide drawing has them at equal distances, so
 * the answers below it line up. In the narrow one two columns are as far apart
 * as their buttons and their names need, and all of them share the rest.
 */
export const placeColumns = (
  names: readonly string[][],
  { size, width, hit, gap, label, lane }: Frame,
): number[] => {
  const n = names.length
  if (size === 'wide') return names.map((_, at) => ((at + 0.5) * width) / n)
  const halves = names.map(
    (lines) =>
      Math.max(...lines.map((line) => estimateWidth(line, label.size))) / 2,
  )
  const edge = (half = 0) => Math.max(half, (hit + gap - lane.gap) / 2)
  // Before each column, and after the last one.
  const needs = [
    edge(halves[0]),
    ...halves
      .slice(1)
      .map((half, at) =>
        Math.max(hit + gap, (halves[at] ?? 0) + half + label.apart),
      ),
    edge(halves.at(-1)),
  ]
  const total = needs.reduce((sum, need) => sum + need, 0)
  const spare = Math.max(0, width - total) / n
  const scale = Math.min(1, width / total)
  return names.map((_, at) =>
    needs
      .slice(0, at + 1)
      .reduce(
        (sum, need, before) => sum + need * scale + spare * (before ? 1 : 0.5),
        0,
      ),
  )
}

/** As wide as the closest neighbors and the edges of the drawing allow. */
const widthOfLanes = (xs: readonly number[], { width, lane }: Frame): number =>
  Math.min(
    2 * (xs[0] ?? 0),
    2 * (width - (xs.at(-1) ?? 0)),
    ...xs.slice(1).map((x, at) => x - (xs[at] ?? 0) - lane.gap),
  )

/** Piles stand side by side when all of them fit, and share one when not. */
const standApart = (
  columns: readonly Column[],
  { hit, gap, width, lane }: Frame,
): boolean =>
  columns.every(
    ({ shapes }) =>
      shapes * (hit + gap) - gap <= width / columns.length - lane.gap,
  )

/** The examples in piles that stand on the model, one column for each topic. */
export const layPiles = (columns: readonly Column[], frame: Frame): Piles => {
  const { hit, gap, label, lane } = frame
  const step = hit + gap
  const names = columns.map((column) =>
    wrapLabel(column.label, frame, columns.length),
  )
  const xs = placeColumns(names, frame)
  const width = widthOfLanes(xs, frame)
  const top = Math.max(...names.map((lines) => lines.length)) * label.leading
  const areApart = standApart(columns, frame)
  const rows = Math.max(
    ...columns.map(({ piles, tallest }) =>
      areApart ? tallest : piles.reduce((sum, { ids }) => sum + ids.length, 0),
    ),
  )
  const height = top + label.gap + 2 * lane.pad + rows * step - gap
  const floor = height - lane.pad - hit / 2

  const lanes: Lane[] = columns.map(({ id }, at) => {
    const lines = names[at] ?? []
    return {
      id,
      x: xs[at] ?? 0,
      width,
      label: lines.map((text, line) => ({
        text,
        y: top - (lines.length - 1 - line) * label.leading - 3,
      })),
    }
  })

  const places = Object.fromEntries(
    columns.flatMap(({ piles }, at): [string, Place][] => {
      const x = lanes[at]?.x ?? 0
      if (!areApart)
        return piles
          .flatMap(({ ids }) => ids)
          .map((id, row) => [id, { x, y: floor - row * step }])
      return piles.flatMap(({ ids }, pile) =>
        ids.map((id, row): [string, Place] => [
          id,
          {
            x: x + (pile - (piles.length - 1) / 2) * step,
            y: floor - row * step,
          },
        ]),
      )
    }),
  )
  return { frame, height, top: top + label.gap, lanes, places }
}

/**
 * What the model saw of each topic, as small marks under its column. A column
 * with more than it can hold makes them smaller.
 */
export const layStrip = (
  lessons: readonly Lesson[],
  { frame, lanes }: Pick<Piles, 'frame' | 'lanes'>,
): Strip => {
  const { height, radius, step, clash } = frame.strip
  const y = height / 2
  const rows = lessons.map(({ id, votes, isTie }) => {
    const lane = lanes.find((item) => item.id === id)
    const between = isTie ? clash : step * 1.6
    // Each mark, with the room there is before it.
    const steps = votes.flatMap(({ shape, count }, pile) =>
      Array.from({ length: count }, (_, at) => ({
        key: `${id}-${shape}-${at}`,
        shape,
        isNext: at === 0 && pile > 0,
        before: at > 0 ? step : pile > 0 ? between : 0,
      })),
    )
    const wide = steps.reduce((sum, { before }) => sum + before, 2 * radius)
    const scale = Math.min(1, (lane?.width ?? 0) / wide)
    const start = (lane?.x ?? 0) - (wide / 2 - radius) * scale
    const marks = steps.map(({ key, shape }, at) => ({
      key,
      shape,
      scale,
      x:
        start +
        scale *
          steps.slice(0, at + 1).reduce((sum, { before }) => sum + before, 0),
      y,
    }))
    const clashes = isTie
      ? steps.flatMap(({ isNext }, at) => {
          const mark = marks[at]
          return isNext && mark
            ? [{ x: mark.x - (between * scale) / 2, y, scale }]
            : []
        })
      : []
    return { marks, clashes }
  })
  return {
    frame,
    marks: rows.flatMap(({ marks }) => marks),
    clashes: rows.flatMap(({ clashes }) => clashes),
  }
}

/** A speech bubble whose tail reaches up to the model. */
export const bubblePath = ({ bubble }: Frame): string => {
  const { width, height, tail, inset } = bubble
  const x = width / 2
  const r = 10
  const top = tail + inset
  return [
    `M${-x + r} ${top}H-6L0 ${inset}L6 ${top}H${x - r}`,
    `a${r} ${r} 0 0 1 ${r} ${r}v${height - 2 * r}`,
    `a${r} ${r} 0 0 1 ${-r} ${r}H${-x + r}`,
    `a${r} ${r} 0 0 1 ${-r} ${-r}v${-(height - 2 * r)}`,
    `a${r} ${r} 0 0 1 ${r} ${-r}Z`,
  ].join('')
}
