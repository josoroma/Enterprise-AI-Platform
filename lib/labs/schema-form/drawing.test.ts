import { describe, expect, it } from 'vitest'

import { CODE_WIDTH, FRAMES } from '@/lib/labs/schema-form/constants'
import { drawForm } from '@/lib/labs/schema-form/drawing'
import { ALL_SHAPES } from '@/lib/labs/schema-form/issues'
import type { Frame, SchemaFormState } from '@/lib/labs/schema-form/types'
import { startForm } from '@/lib/labs/schema-form/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('schema-form', 'json-schemas')

const draw = (frame: Frame, change: Partial<SchemaFormState> = {}) =>
  drawForm(frame, spec, { ...startForm(), ...change }, 'es')

describe.each(Object.entries(FRAMES))('the %s drawing', (_, frame) => {
  const all = ALL_SHAPES.map((shape) => draw(frame, { shape }))

  it('keeps its text at 12px on the narrowest screen it is for', () => {
    // 254px is what a 320px phone leaves. The wide one starts at 640px.
    const scale = (frame.width < 400 ? 254 : 640) / frame.width
    for (const size of Object.values(frame.font))
      expect(size * scale).toBeGreaterThanOrEqual(11.8)
  })

  it('stays inside its box, with no line of code over another', () => {
    for (const { bands, papers } of all) {
      for (const paper of papers) {
        expect(paper.x).toBeGreaterThanOrEqual(0)
        expect(paper.x + paper.width).toBeLessThanOrEqual(frame.width)
      }
      for (const { top, height, lines } of bands) {
        const boxes = lines.map(({ text, x, y, anchor, look }) => {
          const size = look === 'name' ? frame.font.code : frame.font.type
          const width = text.length * size * CODE_WIDTH
          const left = anchor === 'end' ? x - width : x
          expect(y).toBeGreaterThan(top + size * 0.7)
          expect(y).toBeLessThan(top + height)
          return { left, right: left + width, y }
        })
        const limit = frame.gutter || frame.width
        for (const { left, right } of boxes) {
          expect(left).toBeGreaterThanOrEqual(0)
          expect(right).toBeLessThanOrEqual(limit)
        }
        boxes.forEach((a, index) =>
          boxes.slice(index + 1).forEach((b) => {
            const isApart =
              Math.abs(a.y - b.y) > 11 || a.right <= b.left || b.right <= a.left
            expect(isApart).toBe(true)
          }),
        )
      }
    }
  })

  it('squeezes the words that would leave the paper', () => {
    const [paper] = drawForm(
      frame,
      {
        ...spec,
        invoices: spec.invoices.map((invoice) => ({
          ...invoice,
          item: { es: 'Molduras W', en: 'Moldings W' },
          quantity: { es: '6 m', en: '6 m' },
        })),
      },
      startForm(),
      'es',
    ).papers
    const room = frame.paper.width - 2 * frame.paper.pad
    const squeeze = (id: string) =>
      paper?.lines.find((line) => line.id === id)?.squeeze
    expect(squeeze('item')).toBe(frame.gutter > 0 ? undefined : room)
    expect(squeeze('quantity')).toBeUndefined()
  })

  it('puts every value in its band, and the value fits', () => {
    for (const { bands, papers } of all)
      for (const { slots } of papers)
        for (const { id, y, height, width, text } of slots) {
          const band = bands.find(
            (item) => item.id === (id === 'detail' ? 'unit' : id),
          )
          expect(band && y >= band.top).toBe(true)
          expect(band && y + height <= band.top + band.height).toBe(true)
          expect(text.length * frame.font.code * CODE_WIDTH).toBeLessThan(width)
        }
  })

  it('leaves the printed amounts clear of the band above them', () => {
    const top = frame.print.goods - frame.font.print
    for (const { bands } of all)
      for (const band of bands.filter(({ id }) => id !== 'total'))
        expect(band.top + band.height).toBeLessThanOrEqual(top + 2)
  })

  it('has a place to touch over the amounts of each invoice', () => {
    for (const { left, top, width, height } of draw(frame).spots) {
      expect(left + width).toBeLessThanOrEqual(100)
      expect(top + height).toBeLessThanOrEqual(100)
      expect((width / 100) * frame.width).toBeGreaterThan(60)
      expect((height / 100) * frame.height).toBeGreaterThan(60)
    }
  })
})

describe('a paper', () => {
  const paper = (id: string, change?: Partial<SchemaFormState>) => {
    const found = draw(FRAMES.wide, change).papers.find(
      (item) => item.id === id,
    )
    if (!found) throw new Error(id)
    return found
  }

  it('has an empty line where a value was made up, and nothing to link', () => {
    const { blank, slots } = paper('tubalia')
    expect(blank).not.toBeNull()
    expect(slots[0]).toMatchObject({
      text: 'OC-4480',
      verdict: 'wrong',
      badge: 'bad',
      link: null,
    })
    expect(paper('voltera').slots[0]?.link).not.toBeNull()
  })

  it('fits the schema when it is not faithful', () => {
    expect(paper('voltera')).toMatchObject({ fits: true, isFaithful: false })
    expect(paper('cal-duna')).toMatchObject({ fits: true, isFaithful: true })
  })

  it('shows the sum of the invoice the reader picked', () => {
    expect(paper('cal-duna').sum).toBeNull()
    const picked = paper('cal-duna', { pick: 'cal-duna' })
    expect(picked.sum).toMatchObject({ text: 'suma 400', isRight: false })
    expect(picked.slots.at(-1)?.badge).toBe('bad')
    expect(paper('voltera', { pick: 'cal-duna' }).sum).toBeNull()
  })
})
