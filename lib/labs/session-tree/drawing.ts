import { round } from '@/lib/labs/numbers'
import type { Frame, Link, Place } from '@/lib/labs/session-tree/types'

/** Where each row goes: the sessions of the past, the disk and two of today. */
export const placeRows = (
  { top, gap, room, page }: Frame,
  pastRows: number,
): Place => {
  const past = Array.from({ length: pastRows }, (_, index) => top + index * gap)
  const disk = (past.at(-1) ?? top) + gap + room
  const first = disk + gap + room
  return {
    past,
    disk,
    next: [first, first + gap],
    height: first + gap + page.height / 2 + 6,
  }
}

/** The left side of a page in its column. */
export const pageX = ({ page, right }: Frame, index: number, total: number) =>
  round(page.x + (index * (right - page.width - page.x)) / (total - 1))

/** The line that brings a session to its row. */
export const traceLink = (
  { lanes: [trunk, side], gap, dot }: Frame,
  { link, from, y }: { link: Link; from: number; y: number },
): string => {
  const bend = gap * 0.42
  switch (link) {
    case 'start':
      return ''
    case 'trunk':
    case 'open':
      return `M${trunk} ${from}V${y}`
    case 'branch':
      return `M${trunk} ${from}C${trunk} ${from + bend} ${side} ${from + bend * 0.4} ${side} ${from + bend * 1.4}V${y}`
    case 'summary':
      return `M${trunk} ${from}V${y - dot * 1.5}Q${trunk} ${y} ${side} ${y}`
  }
}

/** The outline of a page with its corner folded, and the fold. */
export const tracePage = ({ width, height }: Frame['page']) => {
  const fold = round(width * 0.34)
  return {
    outline: `M0 0H${width - fold}L${width} ${fold}V${height}H0Z`,
    fold: `M${width - fold} 0V${fold}H${width}`,
    lines: [0.5, 0.7]
      .map((at) => `M${width * 0.24} ${height * at}H${width * 0.76}`)
      .join(''),
  }
}
