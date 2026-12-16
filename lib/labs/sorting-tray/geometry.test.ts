import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { FRAMES, OUTSIDE } from '@/lib/labs/sorting-tray/constants'
import {
  cornerIn,
  faceLines,
  layTray,
  roundPath,
  shortName,
  textWidth,
  wrapWords,
} from '@/lib/labs/sorting-tray/geometry'
import type { Box, Tray } from '@/lib/labs/sorting-tray/types'
import { startTray } from '@/lib/labs/sorting-tray/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const TRAYS = LAB_USES.flatMap(({ lesson, spec }) =>
  spec.id === 'sorting-tray'
    ? LOCALES.flatMap((locale) =>
        Object.values(FRAMES).map((frame) => ({
          lesson,
          locale,
          size: frame.size,
          frame,
          spec,
        })),
      )
    : [],
)

const boxesOf = ({
  cards,
  cardWidth,
  frame,
}: Tray): (Box & { place: string })[] =>
  cards.map(({ x, y, place }) => ({
    place,
    x,
    y,
    width: cardWidth,
    height: frame.card.height,
  }))

const holds = (outer: Box, inner: Box): boolean =>
  inner.x >= outer.x &&
  inner.y >= outer.y &&
  inner.x + inner.width <= outer.x + outer.width &&
  inner.y + inner.height <= outer.y + outer.height

const areApart = (one: Box, other: Box, gap: number): boolean =>
  one.x + one.width + gap <= other.x ||
  other.x + other.width + gap <= one.x ||
  one.y + one.height + gap <= other.y ||
  other.y + other.height + gap <= one.y

const zoneOf = (tray: Tray, id: string) => {
  const zone = tray.zones.find((item) => item.id === id)
  if (!zone) throw new Error(`There is no place ${id}`)
  return zone
}

describe.each(TRAYS)('$lesson, $locale, $size', ({ spec, locale, frame }) => {
  const ids = spec.cards.map(({ id }) => id)
  const full = { placed: ids, waiting: [] }
  const page = (tray: Tray) => ({
    x: 0,
    y: 0,
    width: frame.width,
    height: tray.height,
  })

  it('keeps every place in the drawing, at every step', () => {
    for (const count of ids.keys()) {
      const tray = layTray(
        spec,
        { placed: ids.slice(0, count), waiting: ids.slice(count) },
        locale,
        frame,
      )
      for (const zone of tray.zones) {
        expect(holds(page(tray), zone), zone.id).toBe(true)
        // 48 units at least, so a finger finds it.
        expect(zone.middle.y * 2, zone.id).toBeGreaterThanOrEqual(48)
        expect(zone.path).not.toMatch(/NaN|undefined/)
      }
      expect(tray.inHand?.id).toBe(ids[count])
    }
  })

  it('puts each card in its place, apart from the others', () => {
    const tray = layTray(spec, full, locale, frame)
    const boxes = boxesOf(tray)
    expect(tray.cards).toHaveLength(spec.cards.length)
    for (const card of spec.cards)
      expect(tray.cards.find(({ id }) => id === card.id)?.place).toBe(
        card.group,
      )
    boxes.forEach((box, index) => {
      expect(holds(zoneOf(tray, box.place), box)).toBe(true)
      for (const other of boxes.slice(index + 1))
        expect(areApart(box, other, 8)).toBe(true)
    })
  })

  it('writes names above or beside the cards, never under them', () => {
    const tray = layTray(spec, full, locale, frame)
    const boxes = boxesOf(tray)
    for (const zone of tray.zones)
      for (const { text, x, y } of [...zone.label, ...zone.hint]) {
        const line = {
          x: zone.x + x,
          y: zone.y + y - 11,
          width: textWidth(text, frame.hint.size),
          height: 14,
        }
        expect(holds(zone, line), text).toBe(true)
        for (const box of boxes) expect(areApart(line, box, 0), text).toBe(true)
      }
  })

  it('has room for the words of every card', () => {
    const tray = layTray(spec, full, locale, frame)
    const room = tray.cardWidth - frame.card.margin
    for (const { front, back } of tray.cards)
      for (const lines of [front, back ?? []]) {
        expect(lines.length).toBeLessThanOrEqual(3)
        for (const line of lines)
          expect(textWidth(line, frame.card.size), line).toBeLessThanOrEqual(
            room,
          )
      }
  })

  it('cuts no word of a card', () => {
    const tray = layTray(spec, full, locale, frame)
    for (const { id, text, back } of spec.cards) {
      const face = tray.cards.find((card) => card.id === id)
      for (const [lines, whole] of [
        [face?.front, text[locale]],
        [face?.back, back && shortName(back[locale])],
      ] as const) {
        const shown = lines?.join(' ').replace(/…$/, '') ?? ''
        expect(whole?.startsWith(shown) ?? shown === '', shown).toBe(true)
        expect(whole?.slice(shown.length) ?? '', shown).toMatch(/^([\s.,;:]|$)/)
      }
    }
  })

  it('writes with letters a phone can show', () => {
    for (const { size } of [frame.label, frame.hint, frame.card])
      expect(size).toBeGreaterThanOrEqual(12)
  })
})

it('marks the two cards that prove AWS’s part, and no other', () => {
  const rareIn = (lesson: string) => {
    const spec = labSample('sorting-tray', lesson)
    const placed = spec.cards.map(({ id }) => id)
    const { cards } = layTray(
      spec,
      { placed, waiting: [] },
      'es',
      FRAMES.narrow,
    )
    return cards.flatMap(({ id, isRare }) => (isRare ? [id] : []))
  }
  expect(rareIn('compliance-on-aws')).toEqual(['auditor', 'iso'])
  expect(rareIn('touring-the-console')).toEqual([])
  expect(rareIn('what-is-ai')).toEqual([])
})

describe('cornerIn', () => {
  it('measures from the corner of the drawing, in widths', () => {
    const box = { left: 100, top: 400, width: 200 }
    expect(cornerIn(box, { x: 150, y: 300 })).toEqual({ x: 0.25, y: -0.5 })
    expect(cornerIn(box, { x: 100, y: 400 })).toEqual({ x: 0, y: 0 })
  })

  it('has no place in a drawing that is not shown', () => {
    expect(cornerIn({ left: 0, top: 0, width: 0 }, { x: 5, y: 5 })).toBeNull()
  })
})

describe('the shape of a tray', () => {
  const rings = labSample('sorting-tray', 'what-is-ai')
  const stages = labSample('sorting-tray', 'ml-lifecycle')
  const columns = labSample('sorting-tray', 'securing-ai-systems')

  it.each(Object.values(FRAMES))('draws ring inside ring, $size', (frame) => {
    const tray = layTray(rings, startTray(rings), 'es', frame)
    const [outside, ...circles] = tray.zones
    expect(outside?.id).toBe(OUTSIDE)
    circles.slice(1).forEach((ring, index) => {
      const around = circles[index]
      expect(around && holds(around, ring)).toBe(true)
    })
    const [widest] = circles
    expect(outside && widest && areApart(outside, widest, 8)).toBe(true)
  })

  it('keeps a card out of the rings it is not in', () => {
    const ids = rings.cards.map(({ id }) => id)
    for (const frame of Object.values(FRAMES)) {
      const tray = layTray(rings, { placed: ids, waiting: [] }, 'en', frame)
      const order = tray.zones.map(({ id }) => id)
      for (const box of boxesOf(tray))
        for (const ring of order.slice(order.indexOf(box.place) + 1))
          expect(areApart(box, zoneOf(tray, ring), 0), ring).toBe(true)
    }
  })

  it('sets stages and columns side by side when there is room', () => {
    for (const spec of [stages, columns]) {
      const across = layTray(spec, startTray(spec), 'en', FRAMES.wide)
      expect(new Set(across.zones.map(({ y }) => y)).size).toBe(1)
      const down = layTray(spec, startTray(spec), 'en', FRAMES.narrow)
      expect(new Set(down.zones.map(({ x }) => x)).size).toBe(1)
    }
  })

  it.each(Object.values(FRAMES))(
    'holds nine cards in one place and one in the other, $size',
    (frame) => {
      const [first, second] = columns.groups
      const [card] = columns.cards
      if (!first || !second || !card) throw new Error('The sample is empty')
      const cards = Array.from({ length: 10 }, (_, index) => ({
        ...card,
        id: `card-${index}`,
        group: index === 9 ? second.id : first.id,
      }))
      for (const layout of ['columns', 'stages', 'rings'] as const) {
        const spec = { ...columns, layout, groups: [first, second], cards }
        const placed = cards.map(({ id }) => id)
        const tray = layTray(spec, { placed, waiting: [] }, 'en', frame)
        const boxes = boxesOf(tray)
        expect(boxes).toHaveLength(10)
        boxes.forEach((box, index) => {
          expect(holds(zoneOf(tray, box.place), box)).toBe(true)
          for (const other of boxes.slice(index + 1))
            expect(areApart(box, other, 8)).toBe(true)
        })
      }
    },
  )
})

describe('words on a card', () => {
  it('are whole, with an ellipsis for the rest', () => {
    const text = 'Writes the owner a summary of the visit in plain words'
    const lines = faceLines(text, 85, 14.5)
    expect(lines).toEqual(['Writes the', 'owner a', 'summary…'])
  })

  it('do not end in a comma, "a" or "de"', () => {
    const text = 'Estima qué citas se perderán, a partir de dos años de citas'
    expect(faceLines(text, 85, 14.5).at(-1)).toBe('perderán…')
    const notes = 'Convierte en texto las notas de voz de la veterinaria'
    expect(faceLines(notes, 90, 13.5).at(-1)).toBe('de voz…')
  })

  it('are left out when one is too long for the last line', () => {
    const text = 'Estimates which appointments will be missed, from two years'
    expect(faceLines(text, 85, 14.5)).toEqual(['Estimates', 'which…'])
    // Cut short, she would be "ilustrador", who is a man.
    const drawing = 'El dibujo imita a una ilustradora viva, y su nombre'
    expect(faceLines(drawing, 71, 13.5)).toEqual(['El dibujo', 'imita…'])
    expect(faceLines(drawing, 75, 13.5).at(-1)).toBe('ilustradora…')
  })

  it('are never all left out', () => {
    const text = 'Appointments, appointments, appointments, appointments'
    expect(faceLines(text, 60, 14.5)).toEqual(['Appointments,'])
  })

  it('stay as they are when they fit', () => {
    expect(faceLines('AWS Glue', 85, 14.5)).toEqual(['AWS Glue'])
    expect(wrapWords('AWS Glue', 40, 14.5)).toEqual(['AWS', 'Glue'])
  })

  it('leave out what is in brackets', () => {
    expect(shortName('AWS Quick (en la guía, Amazon Quick)')).toBe('AWS Quick')
    expect(shortName('Model catalog')).toBe('Model catalog')
  })
})

it('draws a shape with the same steps at any size', () => {
  const square = (side: number) => [
    { x: 0, y: 0 },
    { x: side, y: 0 },
    { x: side, y: side },
    { x: 0, y: side },
  ]
  const steps = (path: string) => path.replace(/[\d. -]+/g, ' ')
  expect(steps(roundPath(square(10), 4))).toBe(steps(roundPath(square(90), 12)))
  expect(roundPath(square(40), 10)).toMatch(/^M0 10Q0 0 10 0L30 0Q40 0 40 10/)
})
