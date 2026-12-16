import { round } from '@/lib/labs/numbers'
import { HIDDEN_MEASURES } from '@/lib/labs/overlap-score/constants'
import type {
  BoardFrame,
  Ladder,
  LadderFrame,
  Link,
  Tile,
  Track,
  Word,
} from '@/lib/labs/overlap-score/types'

const longestOf = (words: readonly Word[]): number =>
  Math.max(0, ...words.map(({ text }) => text.length))

const tileWidth = (characters: number, frame: LadderFrame): number =>
  characters * frame.column + 2 * frame.padding

/** Where the two columns meet the threads. No summary moves them. */
export const placeColumns = (
  reference: readonly Word[],
  summaries: readonly (readonly Word[])[],
  frame: LadderFrame,
) => {
  const { minGutter, maxGutter, sumWidth } = frame
  const width = frame.width - 2 * frame.inset
  const columnsAt = (most: number) => ({
    left: Math.max(
      sumWidth,
      tileWidth(Math.min(most, longestOf(reference)), frame),
    ),
    right: tileWidth(Math.min(most, longestOf(summaries.flat())), frame),
  })
  let most = Math.max(longestOf(reference), longestOf(summaries.flat()))
  let { left, right } = columnsAt(most)
  // Only words that leave no room for the threads are cut.
  while (left + right > width - minGutter && most > 1) {
    most -= 1
    ;({ left, right } = columnsAt(most))
  }
  const gutter = Math.min(maxGutter, width - left - right)
  const start = frame.inset + (width - left - gutter - right) / 2
  return {
    most,
    edges: {
      reference: round(start + left),
      summary: round(start + left + gutter),
    },
  }
}

const cut = (text: string, most: number): string =>
  text.length > most ? `${text.slice(0, most - 1)}…` : text

/** A soft curve that leaves and arrives level. */
const curve = (
  from: { x: number; y: number },
  to: { x: number; y: number },
): string => {
  const middle = round((from.x + to.x) / 2)
  return `M${from.x} ${from.y}C${middle} ${from.y} ${middle} ${to.y} ${to.x} ${to.y}`
}

type LadderParts = {
  reference: readonly Word[]
  /** All of them, so the drawing keeps its size from one to the next. */
  summaries: readonly (readonly Word[])[]
  summary: readonly Word[]
  links: readonly Link[]
  /** How many threads are drawn so far. */
  drawn: number
  /** The reader found that this summary fools ROUGE. */
  isTrap: boolean
}

/** Each word of the reference in a row, and its threads to the summary. */
export const drawLadder = (
  { reference, summaries, summary, links, drawn, isTrap }: LadderParts,
  frame: LadderFrame,
): Pick<Ladder, 'height' | 'edges' | 'reference' | 'summary' | 'threads'> & {
  sumY: number
} => {
  const { most, edges } = placeColumns(reference, summaries, frame)
  const rowTop = (row: number) => frame.top + row * frame.pitch
  const middle = (row: number) => rowTop(row) + frame.tileHeight / 2
  const reached = links.slice(0, drawn)
  const place = (words: readonly Word[], side: keyof Link): Tile[] =>
    words.map(({ text: written }, index) => {
      const text = cut(written, most)
      const width = tileWidth(text.length, frame)
      return {
        index,
        text,
        x: round(side === 'from' ? edges.reference - width : edges.summary),
        y: rowTop(index),
        width: round(width),
        look: reached.some((link) => link[side] === index)
          ? 'shared'
          : isTrap && side === 'to'
            ? 'wrong'
            : 'alone',
      }
    })
  const rows = Math.max(
    reference.length + frame.sumRows,
    ...summaries.map((words) => words.length),
  )
  return {
    height: rowTop(rows),
    edges,
    reference: place(reference, 'from'),
    summary: place(summary, 'to'),
    threads: links.map(({ from, to }, order) => ({
      from,
      path: curve(
        { x: edges.reference, y: middle(from) },
        { x: edges.summary, y: middle(to) },
      ),
      isDrawn: order < drawn,
    })),
    sumY: rowTop(reference.length),
  }
}

/**
 * How far to the side each dot goes, so that dots at the same height, or close
 * to it, stay apart. Their height never changes: it is the score.
 */
export const spreadDots = (
  heights: readonly number[],
  radius: number,
): number[] => {
  const step = 2 * radius + 2
  const groups = heights
    .map((y, index) => ({ y, index }))
    .sort((a, b) => a.y - b.y || a.index - b.index)
    .reduce<{ y: number; index: number }[][]>((all, dot) => {
      const group = all.at(-1)
      const last = group?.at(-1)
      return group && last && dot.y - last.y < step
        ? [...all.slice(0, -1), [...group, dot]]
        : [...all, [dot]]
    }, [])
  return heights.map((_, index) => {
    const group = groups.find((dots) => dots.some((dot) => dot.index === index))
    const order = (group ?? []).map((dot) => dot.index).sort((a, b) => a - b)
    return (order.indexOf(index) - (order.length - 1) / 2) * step
  })
}

/**
 * A place for each summary on each measure, and the lines between them.
 * `shown` is how many measures are, from the left.
 */
export const placeTracks = (
  shares: readonly (readonly number[])[],
  shown: number,
  frame: BoardFrame,
): Pick<Track, 'places' | 'paths'>[] => {
  const { centers, axisTop, axisBottom, radius } = frame
  const alwaysShown = centers.length - HIDDEN_MEASURES.length
  const entrance = (at: number) => ({
    isShown: at < shown,
    turn: Math.max(0, at - alwaysShown),
  })
  const columns = centers.map((center, at) => {
    const heights = shares.map((row) =>
      round(axisBottom - (row[at] ?? 0) * (axisBottom - axisTop)),
    )
    const offsets = spreadDots(heights, radius)
    return heights.map((y, index) => ({ x: center + (offsets[index] ?? 0), y }))
  })
  return shares.map((_, index) => {
    const ends = columns.flatMap((column) => column[index] ?? [])
    return {
      places: ends.map((end, at) => ({ ...end, ...entrance(at) })),
      paths: ends.slice(1).map((end, at) => ({
        d: curve(ends[at] ?? end, end),
        ...entrance(at + 1),
      })),
    }
  })
}
