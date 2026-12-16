import type { Locale } from '@/lib/i18n/types'
import { round } from '@/lib/labs/numbers'
import type { SortingTraySpec } from '@/lib/labs/schema'
import { CARD_LINES, OUTSIDE } from '@/lib/labs/sorting-tray/constants'
import type {
  Box,
  CardFace,
  Frame,
  Point,
  TextLine,
  Tray,
  TrayState,
  Zone,
} from '@/lib/labs/sorting-tray/types'
import { placesOf, rareBack } from '@/lib/labs/sorting-tray/utils'

/** Keeps the widest stroke inside the viewBox. */
const EDGE = 1.5

/** Above the first place, for a mark that sits on its edge. */
const MARK_ROOM = 10

/**
 * How wide Figtree draws its characters, as a share of their size. A placed
 * card has room for about twelve, so an "m" or an "i" makes a difference.
 */
const CHARACTERS: readonly (readonly [RegExp, number])[] = [
  [/[ijlIíÍ.,;:’¡! ]/, 0.25],
  [/[rtf()/1“”-]/, 0.38],
  [/[mwMW]/, 0.85],
  [/[A-ZÁÉÓÚÑ]/, 0.67],
  [/[skxz¿?]/, 0.48],
  [/[acevyáé]/, 0.53],
]
const OTHER_CHARACTER = 0.58

/** Names are semibold, which is a little wider. */
const SEMIBOLD = 1.04

/** The least height of a place, so a finger finds it. */
const MIN_PLACE = 48

/** Between a name and its cards, and after the last row of them. */
const HEAD_GAP = 6

/** Between a name and a hint on the same line. */
const HINT_GAP = 8

export const textWidth = (text: string, size: number): number =>
  [...text].reduce(
    (sum, character) =>
      sum +
      (CHARACTERS.find(([group]) => group.test(character))?.[1] ??
        OTHER_CHARACTER),
    0,
  ) * size

/**
 * Where a corner in the window is in a drawing, as a share of its width both
 * ways, so either layout can turn it into its own units.
 */
export const cornerIn = (
  { left, top, width }: { left: number; top: number; width: number },
  { x, y }: Point,
): Point | null =>
  width > 0 ? { x: (x - left) / width, y: (y - top) / width } : null

/** Splits a text into lines, with its words whole. */
export const wrapWords = (
  text: string,
  width: number,
  size: number,
): string[] =>
  text.split(/\s+/).reduce<string[]>((lines, word) => {
    const last = lines.at(-1)
    const longer = last === undefined ? word : `${last} ${word}`
    return last === undefined || textWidth(longer, size) > width
      ? [...lines, word]
      : [...lines.slice(0, -1), longer]
  }, [])

/** A closed shape with round corners. With the same corners, it can animate. */
export const roundPath = (corners: readonly Point[], radius: number): string =>
  corners
    .map((corner, index) => {
      const before = corners.at(index - 1) ?? corner
      const after = corners[(index + 1) % corners.length] ?? corner
      const toward = ({ x, y }: Point): string => {
        const length = Math.hypot(x - corner.x, y - corner.y)
        const share = length === 0 ? 0 : Math.min(radius / length, 0.5)
        const at = (from: number, to: number) =>
          round(from + (to - from) * share)
        return `${at(corner.x, x)} ${at(corner.y, y)}`
      }
      const turn = `Q${corner.x} ${corner.y} ${toward(after)}`
      return `${index === 0 ? 'M' : 'L'}${toward(before)}${turn}`
    })
    .join('')
    .concat('Z')

/**
 * A last line with room for its ellipsis. It does not end in "a" or "de". When
 * not even its first word fits, there is none.
 */
const endLine = (line: string, width: number, size: number): string | null => {
  const start = line.replace(/(?: \p{Ll}{1,2})+$/u, '').replace(/[.,;:]$/, '')
  if (textWidth(`${start}…`, size) <= width) return `${start}…`
  return start.includes(' ')
    ? endLine(start.slice(0, start.lastIndexOf(' ')), width, size)
    : null
}

/**
 * A long word is left out, not cut: "ilustradora" without its end is another
 * word.
 */
const endLines = (
  lines: readonly string[],
  width: number,
  size: number,
): string[] => {
  const before = lines.slice(0, -1)
  const end = endLine(lines.at(-1) ?? '', width, size)
  if (end !== null) return [...before, end]
  return before.length > 0 ? endLines(before, width, size) : [...lines]
}

/** The start of a text, with an ellipsis for the rest. */
export const faceLines = (
  text: string,
  width: number,
  size: number,
): string[] => {
  const lines = wrapWords(text, width, size)
  return lines.length <= CARD_LINES
    ? lines
    : endLines(lines.slice(0, CARD_LINES), width, size)
}

/** The reading gives a name in full. On a card, what is in brackets is out. */
export const shortName = (name: string): string =>
  name.replace(/\s*\(.*\)$/, '')

/** A place to draw: its words and how many cards it has. */
type Slot = { id: string; label: string; hint: string; count: number }

/** The words of a place, from the corner of its first line. */
type Head = { label: TextLine[]; hint: TextLine[]; height: number }

/** A place and where its cards line up, from its own corner. */
type Laid = { zone: Zone; cards: Point & { perRow: number } }

type Plan = { laid: Laid[]; height: number; cardWidth: number }

const stackLines = (
  lines: readonly string[],
  top: number,
  { size, leading }: { size: number; leading: number },
): TextLine[] =>
  lines.map((text, index) => ({
    text,
    x: 0,
    y: top + index * leading + (leading + size * 0.72) / 2,
  }))

/** On a phone the hint goes beside the name when it fits, to save a line. */
const wrapHead = (
  { label, hint }: Slot,
  width: number,
  { size, label: name, hint: small }: Frame,
): Head => {
  const names = stackLines(
    wrapWords(label, width / SEMIBOLD, name.size),
    0,
    name,
  )
  const height = names.length * name.leading
  const beside = textWidth(label, name.size) * SEMIBOLD + HINT_GAP
  const first = names[0]
  if (
    size === 'narrow' &&
    first &&
    beside + textWidth(hint, small.size) <= width
  )
    return {
      label: names,
      hint: hint ? [{ text: hint, x: beside, y: first.y }] : [],
      height,
    }
  const hints = hint
    ? stackLines(wrapWords(hint, width, small.size), height, small)
    : []
  return {
    label: names,
    hint: hints,
    height: height + hints.length * small.leading,
  }
}

const moveLines = (lines: readonly TextLine[], by: Point): TextLine[] =>
  lines.map(({ text, x, y }) => ({ text, x: x + by.x, y: y + by.y }))

const boxCorners =
  ({ width, height }: Pick<Box, 'width' | 'height'>) =>
  (inset: number): Point[] => [
    { x: inset, y: inset },
    { x: width - inset, y: inset },
    { x: width - inset, y: height - inset },
    { x: inset, y: height - inset },
  ]

const drawZone = ({
  id,
  box,
  corners = boxCorners(box),
  radius,
  head,
  text,
  ownHeight = box.height,
}: {
  id: string
  box: Box
  corners?: (inset: number) => Point[]
  radius: number
  head: Head
  /** Where the words start. */
  text: Point
  /** Without the rings inside it. */
  ownHeight?: number
}): Zone => ({
  ...box,
  id,
  path: roundPath(corners(0), radius),
  focusPath: roundPath(corners(4), Math.max(radius - 4, 4)),
  label: moveLines(head.label, text),
  hint: moveLines(head.hint, text),
  mark: { x: box.width - 22, y: 1 },
  middle: { x: box.width / 2, y: ownHeight / 2 },
})

/** One below the other: compartments, or steps that point to the next one. */
const layRows = (
  slots: readonly Slot[],
  isProcess: boolean,
  frame: Frame,
): Plan => {
  const { gap, pad, point, card } = frame
  const edge = isProcess ? EDGE : frame.rim
  const width = frame.width - 2 * edge
  const laid: Laid[] = []
  let y = isProcess ? MARK_ROOM : edge
  slots.forEach((slot, index) => {
    const head = wrapHead(slot, width - 2 * pad - 4, frame)
    const rows = Math.ceil(slot.count / 2)
    const height =
      rows === 0
        ? Math.max(card.height, head.height + 2 * pad)
        : pad + head.height + HEAD_GAP + rows * (card.height + gap)
    const top = rows === 0 ? (height - head.height) / 2 : pad
    const notch = index === 0 ? 0 : point
    const tip = index === slots.length - 1 ? 0 : point
    const steps = (inset: number): Point[] => [
      { x: inset, y: inset },
      { x: width / 2, y: notch + inset },
      { x: width - inset, y: inset },
      { x: width - inset, y: height - inset },
      { x: width / 2, y: height + tip - inset },
      { x: inset, y: height - inset },
    ]
    laid.push({
      zone: drawZone({
        id: slot.id,
        box: { x: edge, y, width, height },
        corners: isProcess ? steps : undefined,
        radius: 12,
        head,
        text: { x: pad + 2, y: top },
      }),
      cards: { x: pad, y: pad + head.height + HEAD_GAP, perRow: 2 },
    })
    y += height + gap
  })
  return {
    laid,
    height: y - gap + edge,
    cardWidth: (width - 2 * pad - gap) / 2,
  }
}

/** Side by side: compartments, or steps that point to the next one. */
const layColumns = (
  slots: readonly Slot[],
  isProcess: boolean,
  frame: Frame,
): Plan => {
  const { gap, pad, point, rim, card } = frame
  const edge = isProcess ? EDGE : rim
  const top = isProcess ? MARK_ROOM : rim
  // Beside the cards, with room for their focus ring. Five columns leave the
  // cards so narrow that words like "ilustradora" need the rest.
  const side = isProcess || slots.length > 4 ? 6 : 8
  // The point of a step takes room from the next one, not from its cards.
  const points = isProcess ? (slots.length - 1) * point : 0
  const free = frame.width - 2 * edge - points - (slots.length - 1) * gap
  const cardWidth = free / slots.length - 2 * side
  const heads = slots.map((slot) => wrapHead(slot, cardWidth - 2, frame))
  const headHeight = Math.max(...heads.map((head) => head.height))
  // Two rows from the start, so most trays never change size.
  const rows = Math.max(2, ...slots.map(({ count }) => count))
  const height = pad + headHeight + HEAD_GAP + rows * (card.height + gap)
  const cardsTop = pad + headHeight + HEAD_GAP
  let x = edge
  const laid = heads.map((head, index): Laid => {
    const notch = isProcess && index > 0 ? point : 0
    const tip = isProcess && index < slots.length - 1 ? point : 0
    const left = side + notch
    const width = left + cardWidth + side
    const steps = (inset: number): Point[] => [
      { x: inset, y: inset },
      { x: width - inset, y: inset },
      { x: width + tip - inset, y: height / 2 },
      { x: width - inset, y: height - inset },
      { x: inset, y: height - inset },
      { x: notch + inset, y: height / 2 },
    ]
    const zone = drawZone({
      id: slots[index]?.id ?? '',
      box: { x, y: top, width, height },
      corners: isProcess ? steps : undefined,
      radius: 12,
      head,
      text: { x: left + 2, y: pad },
    })
    x += width + gap
    return { zone, cards: { x: left, y: cardsTop, perRow: 1 } }
  })
  return { laid, height: top + height + edge, cardWidth }
}

/**
 * Each ring holds the next one. In the narrow drawing the cards go under the
 * name of their ring and the outside is above. In the wide one they go beside
 * the names, in two columns that all the rings share.
 */
const layRings = (slots: readonly Slot[], frame: Frame): Plan => {
  const { gap, pad, ringStep, card } = frame
  const isWide = frame.size === 'wide'
  const outside = slots.find(({ id }) => id === OUTSIDE)
  const rings = slots.filter(({ id }) => id !== OUTSIDE)
  const row = card.height + gap
  const full = frame.width - 2 * EDGE
  const depth = (rings.length - 1) * ringStep
  const cardWidth = isWide ? 121 : (full - 2 * (depth + pad) - gap) / 2

  // The outside: a column on the left, or a row with its cards on the right.
  const aside = cardWidth + 2 * gap
  const head = outside
    ? wrapHead(outside, isWide ? cardWidth - 2 : full - aside - pad, frame)
    : null
  const outsideCards = isWide ? pad + (head?.height ?? 0) + HEAD_GAP : gap
  const outsideHeight = head
    ? Math.max(
        card.height,
        head.height + 2 * pad,
        outside?.count ? outsideCards + outside.count * row : 0,
      )
    : 0

  const left = EDGE + (isWide && head ? aside + gap : 0)
  const top = MARK_ROOM + (isWide || !head ? 0 : outsideHeight + gap)
  const width = frame.width - EDGE - left
  const cardsAt = frame.width - EDGE - depth - pad - 2 * cardWidth - gap
  const bands = rings.map((ring, index) => {
    const inset = index * ringStep
    const x = left + inset
    const room = isWide
      ? cardsAt - x - 2 * pad
      : width - 2 * inset - 2 * pad - 4
    const words = wrapHead(ring, room, frame)
    const rows = Math.ceil(ring.count / 2)
    const height = isWide
      ? Math.max(words.height + 2 * pad, gap + Math.max(1, rows) * row)
      : rows === 0
        ? Math.max(MIN_PLACE, words.height + 2 * pad)
        : pad + words.height + HEAD_GAP + rows * row
    const textTop = isWide || rows === 0 ? (height - words.height) / 2 : pad
    return { ring, inset, x, words, height, textTop }
  })
  // Many cards outside make the smallest ring taller.
  const inner = Math.max(
    bands.reduce((sum, { height }) => sum + height, 0),
    isWide ? outsideHeight - depth : 0,
  )
  const bottom = top + inner + depth

  let y = top
  const laid = bands.map(
    ({ ring, inset, x, words, height, textTop }, index): Laid => {
      const zone = drawZone({
        id: ring.id,
        box: { x, y, width: width - 2 * inset, height: bottom - inset - y },
        radius: Math.max(26 - index * 5, 10),
        head: words,
        text: { x: pad + 2, y: textTop },
        ownHeight: height,
      })
      y += height
      return {
        zone,
        cards: isWide
          ? { x: cardsAt - x, y: gap, perRow: 2 }
          : { x: pad, y: pad + words.height + HEAD_GAP, perRow: 2 },
      }
    },
  )
  if (outside && head) {
    const box = {
      x: EDGE,
      y: MARK_ROOM,
      width: isWide ? aside : full,
      height: isWide ? bottom - MARK_ROOM : outsideHeight,
    }
    laid.unshift({
      zone: drawZone({
        id: outside.id,
        box,
        radius: 12,
        head,
        text: {
          x: isWide ? gap + 2 : pad + 2,
          y: isWide ? pad : (outsideHeight - head.height) / 2,
        },
      }),
      cards: {
        x: box.width - gap - cardWidth,
        y: outsideCards,
        perRow: 1,
      },
    })
  }
  return { laid, height: bottom + EDGE, cardWidth }
}

/** Everything the drawing shows, in viewBox units. */
export const layTray = (
  spec: SortingTraySpec,
  { placed, waiting }: Pick<TrayState, 'placed' | 'waiting'>,
  locale: Locale,
  frame: Frame,
): Tray => {
  const groupOf = (id: string) =>
    spec.cards.find((card) => card.id === id)?.group
  const slots = placesOf(spec).map(({ id, label, hint }) => ({
    id,
    label: label[locale],
    hint: hint?.[locale] ?? '',
    count: placed.filter((card) => groupOf(card) === id).length,
  }))
  const isProcess = spec.layout === 'stages'
  const { laid, height, cardWidth } =
    spec.layout === 'rings'
      ? layRings(slots, frame)
      : frame.size === 'wide'
        ? layColumns(slots, isProcess, frame)
        : layRows(slots, isProcess, frame)

  const { card, gap } = frame
  const room = cardWidth - card.margin - 4
  const rare = rareBack(spec)
  const faceOf = (id: string): CardFace[] =>
    spec.cards.flatMap(({ id: own, text, back }, index) =>
      own === id
        ? [
            {
              id,
              number: index + 1,
              front: faceLines(text[locale], room, card.size),
              back: back
                ? faceLines(shortName(back[locale]), room, card.size)
                : null,
              isRare: rare !== null && back?.es === rare,
            },
          ]
        : [],
    )
  return {
    frame,
    layout: spec.layout,
    height: Math.ceil(height),
    cardWidth,
    zones: laid.map(({ zone }) => zone),
    cards: laid.flatMap(({ zone, cards: { x, y, perRow } }) =>
      placed
        .filter((id) => groupOf(id) === zone.id)
        .flatMap(faceOf)
        .map((face, index) => ({
          ...face,
          place: zone.id,
          x: zone.x + x + (index % perRow) * (cardWidth + gap),
          y: zone.y + y + Math.floor(index / perRow) * (card.height + gap),
        })),
    ),
    inHand: waiting.slice(0, 1).flatMap(faceOf)[0] ?? null,
  }
}
