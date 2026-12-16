import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import {
  JOURNEY_STAGES,
  TOKEN_JOURNEY_EXAMPLES,
  TOKEN_JOURNEY_TEXT,
} from '@/lib/labs/token-journey/constants'
import type {
  Box,
  JourneyLayout,
  JourneyView,
  LabelSpot,
  Point,
  SentenceSpot,
  Size,
  TextMark,
  Tile,
} from '@/lib/labs/token-journey/types'
import { seeded } from '@/lib/random/utils'

/** Every JetBrains Mono character is 0.6 of the font size wide. */
const MONO_ADVANCE = 0.6

/** From the baseline up to the middle of a line, as a share of its size. */
const MIDLINE = 0.35

const LABEL_LEADING = 1.2

/** The space between a shape and the line that leaves or reaches it. */
const GAP = 4

/** Where the three dots go after the last number of a vector. */
const REST_DOTS = [5, 11, 17]

/** An invented vector. The same token always gets the same numbers. */
export const tokenVector = (token: string, length: number): number[] => {
  const next = seeded(`token-journey:${token}`)
  return Array.from({ length }, () => {
    const tenths = 1 + Math.floor(next() * 9)
    return (next() < 0.5 ? -tenths : tenths) / 10
  })
}

/** Numbers further from zero get a stronger tint. */
const cellTint = (value: number): number => 0.06 + Math.abs(value) * 0.26

const boxAt = (middle: Point, { width, height }: Size): Box => ({
  x: middle.x - width / 2,
  y: middle.y - height / 2,
  width,
  height,
})

const monoMark = (
  text: string,
  at: Point,
  size: number,
  anchor: TextMark['anchor'] = 'middle',
): TextMark => ({
  text,
  x: at.x,
  y: at.y + size * MIDLINE,
  size,
  anchor,
  font: 'mono',
})

const tileAt = (
  token: string,
  at: Point,
  size: number,
  box: Size,
  origin: Point & { size: number },
): Tile => ({
  box: boxAt(at, box),
  mark: monoMark(token.trim(), at, size),
  from: {
    x: origin.x - at.x,
    y: origin.y - at.y,
    scale: origin.size / size,
  },
})

const linePath = (from: Point, to: Point): string =>
  `M${from.x} ${from.y}L${to.x} ${to.y}`

/** The point `distance` away from `start`, along a level or upright line. */
const towards = (start: Point, end: Point, distance: number): Point => ({
  x: start.x + Math.sign(end.x - start.x) * distance,
  y: start.y + Math.sign(end.y - start.y) * distance,
})

/** An arrow that may turn one rounded corner on its way. */
const arrowPath = (from: Point, to: Point, corner?: Point): string => {
  const wing = towards(to, corner ?? from, 5)
  const side = { x: wing.y - to.y, y: wing.x - to.x }
  const head = `M${wing.x + side.x} ${wing.y + side.y}L${to.x} ${to.y}L${wing.x - side.x} ${wing.y - side.y}`
  if (!corner) return linePath(from, to) + head
  const turn = towards(corner, to, 12)
  return `${linePath(from, towards(corner, from, 12))}Q${corner.x} ${corner.y} ${turn.x} ${turn.y}L${to.x} ${to.y}${head}`
}

const modelLayers = (
  box: Box,
  flow: JourneyLayout['flow'],
  bar: number,
): Box[] => {
  const count = 4
  const inset = 14
  const inner = {
    x: box.x + inset,
    y: box.y + inset,
    width: box.width - inset * 2,
    height: box.height - inset * 2,
  }
  const depth = flow === 'right' ? inner.width : inner.height
  return Array.from({ length: count }, (_, index) => {
    const offset = (index * (depth - bar)) / (count - 1)
    return flow === 'right'
      ? { ...inner, x: inner.x + offset, width: bar }
      : { ...inner, y: inner.y + offset, height: bar }
  })
}

const labelLines = (
  label: string,
  { x, y, anchor, wrap = false }: LabelSpot,
  size: number,
): TextMark[] => {
  const lines = wrap ? label.split(' ') : [label]
  return lines.map((text, index) => {
    const drop = (index - (lines.length - 1) / 2) * LABEL_LEADING
    return {
      text,
      x,
      y: y + (drop + MIDLINE) * size,
      size,
      anchor,
      font: 'sans',
    }
  })
}

/** The middle of a token where it sits in a sentence, spaces left out. */
const inSentence = (
  { start, size }: SentenceSpot,
  before: string,
  token: string,
): Point & { size: number } => {
  const characters = before.length + token.length - token.trim().length / 2
  return { x: start.x + characters * size * MONO_ADVANCE, y: start.y, size }
}

/** Places every shape of the figure for one language and one layout. */
export const journeyView = (
  locale: Locale,
  layout: JourneyLayout,
): JourneyView => {
  const { flow, textSize, lanes, tiles, ids, cells, model } = layout
  const { tokens, next: predicted } = TOKEN_JOURNEY_EXAMPLES[locale]
  const textBefore = (index: number) =>
    tokens
      .slice(0, index)
      .map(({ text }) => text)
      .join('')
  const text = textBefore(tokens.length)
  const sentenceMark = ({ start, size }: SentenceSpot) =>
    monoMark(text, start, size, 'start')

  const goesRight = flow === 'right'
  const place = (along: number, lane: number): Point =>
    goesRight ? { x: along, y: lane } : { x: lane, y: along }
  const depth = ({ width, height }: Size) => (goesRight ? width : height)
  const link = (from: number, to: number, lane: number) =>
    linePath(place(from, lane), place(to, lane))

  const middle = lanes.first + ((tokens.length - 1) * lanes.pitch) / 2
  const span =
    (tokens.length - 1) * lanes.pitch + (goesRight ? tiles.height : tiles.width)
  const cellsEnd = cells.from + cells.count * cells.pitch
  const modelBox = boxAt(
    place((model.from + model.to) / 2, middle),
    goesRight
      ? { width: model.to - model.from, height: span }
      : { width: span, height: model.to - model.from },
  )

  const nextAt = place(layout.next.at, middle)
  const next = tileAt(predicted, nextAt, textSize, layout.next, {
    ...place(model.to, middle),
    size: textSize / 2,
  })
  const ending = layout.longer ?? layout.sentence
  const joinedAt = inSentence(ending, text, predicted)
  const joined = tileAt(
    predicted,
    joinedAt,
    ending.size,
    {
      width:
        predicted.trim().length * ending.size * MONO_ADVANCE +
        ending.slot.padding * 2,
      height: ending.slot.height,
    },
    { ...nextAt, size: textSize },
  )
  const corner = goesRight
    ? { x: nextAt.x, y: joinedAt.y }
    : { x: joinedAt.x, y: nextAt.y }

  return {
    width: layout.width,
    height: layout.height,
    labels: JOURNEY_STAGES.flatMap((stage) => {
      const spot = layout.labels[stage]
      const label = pick(TOKEN_JOURNEY_TEXT.stages[stage], locale)
      return spot ? { stage, lines: labelLines(label, spot, textSize) } : []
    }),
    sentence: sentenceMark(layout.sentence),
    longer: layout.longer && sentenceMark(layout.longer),
    tracks: tokens.map((token, index) => {
      const lane = lanes.first + index * lanes.pitch
      return {
        tile: tileAt(
          token.text,
          place(tiles.at, lane),
          textSize,
          tiles,
          inSentence(layout.sentence, textBefore(index), token.text),
        ),
        id: monoMark(String(token.id), place(ids.at, lane), textSize),
        cells: tokenVector(token.text, cells.count).map((value, position) => {
          const at = place(cells.from + (position + 0.5) * cells.pitch, lane)
          return {
            box: boxAt(at, cells),
            mark: monoMark(formatNumber(value, locale, 1), at, textSize),
            tint: cellTint(value),
          }
        }),
        rest: REST_DOTS.map((offset) => place(cellsEnd + offset, lane)),
        links: {
          ids: link(
            tiles.at + depth(tiles) / 2 + GAP,
            ids.at - ids.reach,
            lane,
          ),
          vectors: link(ids.at + ids.reach, cells.from - GAP, lane),
          model: link(cellsEnd + 24, model.from - GAP, lane),
        },
      }
    }),
    model: { box: modelBox, layers: modelLayers(modelBox, flow, model.bar) },
    arrows: [
      arrowPath(layout.intake.from, layout.intake.to),
      arrowPath(
        place(model.to + GAP, middle),
        place(layout.next.at - depth(layout.next) / 2 - GAP, middle),
      ),
      goesRight
        ? arrowPath(
            { x: corner.x, y: next.box.y - GAP },
            { x: joined.box.x + joined.box.width + GAP * 2, y: corner.y },
            corner,
          )
        : arrowPath(
            { x: next.box.x + next.box.width + GAP, y: corner.y },
            { x: corner.x, y: joined.box.y - GAP },
            corner,
          ),
    ],
    next,
    joined: {
      ...joined,
      via: { x: corner.x - joinedAt.x, y: corner.y - joinedAt.y },
    },
    slot: boxAt(joinedAt, {
      width: joined.box.width - 2,
      height: joined.box.height - 2,
    }),
  }
}
