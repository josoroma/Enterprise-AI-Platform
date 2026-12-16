import type { ConfigScopeSpec } from '@/lib/labs/config-scope/schema'
import type {
  Board,
  Frame,
  Mark,
  Paper,
  Point,
  Pulse,
  Region,
  RegionKind,
  Row,
  ScopePlace,
  ScopeState,
  Seat,
  Wire,
} from '@/lib/labs/config-scope/types'
import {
  arrivalOf,
  hasPatterns,
  isShared,
  reaches,
  spotOf,
} from '@/lib/labs/config-scope/utils'
import { round } from '@/lib/labs/numbers'

/** Keeps a stroke inside the viewBox. */
const EDGE = 1

/** Between a card and the edge of its row or of its session. */
const PAD = 7

const CORNER = 6

/** Between the lines of two places where they get to the same session. */
const ENTRY_STEP = 6

const BAR = { height: 6, gap: 2, start: 84 } as const

const kindOf = (place: ScopePlace): RegionKind => {
  if (isShared(place)) return 'repository'
  return place.scope === 'user' ? 'home' : 'machine'
}

/**
 * A folder of rules has room for one line for each card, so that writing one
 * there does not push the sessions down.
 */
const rowHeight = (
  spec: ConfigScopeSpec,
  { scope }: ScopePlace,
  { row, line }: Frame,
): number =>
  scope === 'rules' && hasPatterns(spec)
    ? line.first + line.step * (spec.cards.length - 1) + 9
    : row.height

/** Files one under the other, in a region for each group of people. */
const layFiles = (spec: ConfigScopeSpec, frame: Frame) => {
  const { region, row, line, files } = frame
  const regions: Region[] = []
  const rows: Row[] = []
  let y = EDGE
  for (const place of spec.places) {
    const kind = kindOf(place)
    const height = rowHeight(spec, place, frame)
    const open = regions.at(-1)
    if (open?.kind === kind) {
      // The row goes where the foot of the region was.
      y += row.gap - region.foot
    } else {
      if (open) y += region.gap
      regions.push({ kind, x: EDGE, y, width: files - EDGE, height: 0 })
      y += region.head
    }
    rows.push({
      id: place.id,
      x: EDGE + row.inset,
      y,
      width: files - EDGE - row.inset * 2,
      height,
      port: {
        x: files - row.inset,
        // The cards leave room for the lines of a tall row.
        y: y + (height > row.height ? line.port : row.height / 2),
      },
    })
    y += height + region.foot
    const current = regions.at(-1)
    if (current) current.height = y - current.y
  }
  return { regions, rows, bottom: y }
}

/** A folder, with a tab on its left. */
export const tabPath = ({ x, y, width, height }: Region): string => {
  const right = round(x + width)
  const bottom = round(y + height)
  const r = 10
  return `M${x} ${y + r}Q${x} ${y} ${x + r} ${y}H${right - r}Q${right} ${y} ${right} ${y + r}V${bottom - r}Q${right} ${bottom} ${right - r} ${bottom}H${x + r}Q${x} ${bottom} ${x} ${bottom - r}Z`
}

/** Corners turned with a radius, for a path of horizontal and vertical lines. */
export const bendPath = (points: readonly Point[]): string =>
  points
    .map((point, index) => {
      const before = points[index - 1]
      const after = points[index + 1]
      if (!before) return `M${round(point.x)} ${round(point.y)}`
      if (!after) return `L${round(point.x)} ${round(point.y)}`
      const toward = ({ x, y }: Point): string => {
        const length = Math.hypot(x - point.x, y - point.y)
        const share = length === 0 ? 0 : Math.min(CORNER / length, 0.5)
        return `${round(point.x + (x - point.x) * share)} ${round(point.y + (y - point.y) * share)}`
      }
      return `L${toward(before)}Q${round(point.x)} ${round(point.y)} ${toward(after)}`
    })
    .join('')

/** When something that goes at the same speed all the way is at each point. */
const timesAlong = (points: readonly Point[]): number[] => {
  const lengths = points.map(({ x, y }, index) => {
    const before = points[index - 1]
    return before ? Math.hypot(x - before.x, y - before.y) : 0
  })
  const total = lengths.reduce((sum, length) => sum + length, 0)
  let gone = 0
  return lengths.map((length) => {
    gone += length
    return total === 0 ? 1 : round(gone / total, 4)
  })
}

/** Where a row of papers starts, so that the last one ends at `right`. */
const paperX = (right: number, total: number, index: number, frame: Frame) => {
  const step = frame.sheet.width + frame.sheet.gap
  return round(right - step * (total - index) + frame.sheet.gap)
}

export const layBoard = (
  spec: ConfigScopeSpec,
  state: ScopeState,
  frame: Frame,
): Board => {
  const { places, sessions, cards } = spec
  const { sheet, lane, region, isStacked } = frame
  const { regions, rows, bottom } = layFiles(spec, frame)
  const numbered = cards.map((card, index) => ({ card, number: index + 1 }))

  const top = isStacked ? bottom + region.gap : EDGE
  const seatTop = top + region.head
  const gaps = frame.sessions.gap * (sessions.length - 1)
  const seatHeight = isStacked
    ? frame.sessions.height
    : (bottom - seatTop - gaps) / sessions.length
  const height = isStacked
    ? seatTop + seatHeight * sessions.length + gaps + EDGE
    : bottom + EDGE

  const papers: Paper[] = rows.flatMap((row) => {
    const here = numbered.filter(
      ({ card }) => spotOf(state, card).place === row.id,
    )
    return here.map(({ card, number }, index) => ({
      id: card.id,
      number,
      isChosen: card.id === state.card,
      x: paperX(row.x + row.width - PAD, here.length, index, frame),
      y: round(row.port.y - sheet.height / 2),
    }))
  })

  const heaviest = cards.reduce((sum, { tokens = 0 }) => sum + tokens, 0)
  const seats: Seat[] = sessions.map((session, at) => {
    const y = seatTop + at * (seatHeight + frame.sessions.gap)
    const { x, width } = frame.sessions
    const marks: Mark[] = numbered.map(({ card, number }, index) => ({
      id: card.id,
      number,
      isChosen: card.id === state.card,
      arrival: arrivalOf(spec, card, spotOf(state, card), session),
      x: paperX(x + width - PAD, cards.length, index, frame),
      y: round(y + (seatHeight - sheet.height) / 2),
    }))
    const barX = x + frame.row.indent + BAR.start
    const barEnd = (marks[0]?.x ?? barX) - PAD * 1.5
    const share = heaviest === 0 ? 0 : (barEnd - barX) / heaviest
    let from = barX
    const bar = numbered.flatMap(({ card }, index) => {
      const arrival = marks[index]?.arrival
      if (!card.tokens || arrival === 'missing' || arrival === 'none') return []
      const length = card.tokens * share
      const block = {
        id: card.id,
        x: round(from),
        y: round(y + seatHeight / 2 + 7.5),
        width: round(Math.max(length - BAR.gap, 2)),
        height: BAR.height,
        isExtra: arrival !== 'right',
      }
      from += length
      return [block]
    })
    return {
      id: session.id,
      x,
      y: round(y),
      width,
      height: round(seatHeight),
      marks,
      isGood: marks.every(({ arrival }) => ['right', 'none'].includes(arrival)),
      bar,
    }
  })

  /** From a file to a session, by the line of its place. */
  const wayOf = (at: number, seat: Seat): Point[] => {
    const port = rows[at]?.port ?? { x: 0, y: 0 }
    const across = lane.x + lane.gap * (places.length - 1 - at)
    const entry =
      seat.y + seat.height / 2 + (at - (places.length - 1) / 2) * ENTRY_STEP
    return [
      port,
      { x: across, y: port.y },
      { x: across, y: entry },
      { x: isStacked ? seat.x + seat.width : seat.x, y: entry },
    ]
  }

  const wires: Wire[] = places.flatMap((place, at) => {
    const branches = seats.flatMap((seat, index) => {
      const session = sessions[index]
      const loaded = cards.filter((card) => {
        const spot = spotOf(state, card)
        return (
          session !== undefined &&
          spot.place === place.id &&
          reaches(place, spot, card, session)
        )
      })
      if (loaded.length === 0) return []
      const way = wayOf(at, seat)
      const isChosen = loaded.some(({ id }) => id === state.card)
      const end = way.at(-1) ?? { x: 0, y: 0 }
      return [{ id: seat.id, path: bendPath(way), end, isChosen }]
    })
    // The branches of the chosen card go over the others.
    branches.sort((a, b) => Number(a.isChosen) - Number(b.isChosen))
    return branches.length > 0 ? [{ id: place.id, branches }] : []
  })
  const chosenPlace = state.spots[state.card]?.place
  wires.sort(
    (a, b) => Number(a.id === chosenPlace) - Number(b.id === chosenPlace),
  )

  const moved = cards.find(({ id }) => id === state.moved)
  const pulses: Pulse[] = !moved
    ? []
    : seats.flatMap((seat, index) => {
        const session = sessions[index]
        const spot = spotOf(state, moved)
        const at = places.findIndex(({ id }) => id === spot.place)
        const place = places[at]
        if (!session || !place || !reaches(place, spot, moved, session))
          return []
        const way = wayOf(at, seat)
        return [
          {
            id: seat.id,
            x: way.map(({ x }) => round(x)),
            y: way.map(({ y }) => round(y)),
            times: timesAlong(way),
          },
        ]
      })

  return {
    frame,
    height: round(height),
    regions,
    head: {
      x: frame.sessions.x + (isStacked ? frame.row.inset + 4 : 2),
      y: top,
    },
    rows,
    papers,
    wires,
    pulses,
    seats,
  }
}
