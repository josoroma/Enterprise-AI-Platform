import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import { round } from '@/lib/labs/numbers'
import { CODE_WIDTH, SCHEMA_FORM_TEXT } from '@/lib/labs/schema-form/constants'
import type { Invoice, SchemaFormSpec } from '@/lib/labs/schema-form/schema'
import type {
  BandView,
  Cell,
  CodeLine,
  Drawing,
  Frame,
  PaperView,
  PrintedLine,
  SchemaFormState,
  Shape,
  SlotView,
  Spot,
} from '@/lib/labs/schema-form/types'
import {
  addsUp,
  conforms,
  extract,
  isFaithful,
  listUnits,
  sumOf,
} from '@/lib/labs/schema-form/utils'

const BADGES = { read: null, honest: 'good', wrong: 'bad' } as const

const TEETH = { count: 8, height: 5 }

/** A paper torn off at the bottom. */
const tearPaper = (x: number, width: number, end: number): string => {
  const tooth = width / TEETH.count
  const teeth = Array.from(
    { length: TEETH.count },
    () => `l${-tooth / 2} ${TEETH.height}l${-tooth / 2} ${-TEETH.height}`,
  ).join('')
  return `M${x} 1h${width}V${end}${teeth}Z`
}

const typeOf = (type: string, presence: Shape['order']): string =>
  presence === 'nullable' ? `["${type}","null"]` : `"${type}"`

const widthOf = (text: string, size: number): number =>
  text.length * CODE_WIDTH * size

/** About how wide a word is in the font of the text, for a size of 1. */
const estimate = (text: string): number =>
  [...text].reduce((sum, letter) => {
    if (/[ ijlftr.,/-]/.test(letter)) return sum + 0.33
    if (/[mwMW]/.test(letter)) return sum + 0.86
    return sum + (/\p{Lu}/u.test(letter) ? 0.68 : 0.57)
  }, 0)

/** The invoice's own words go up to its edge, and no further. */
const squeezeIn = (text: string, size: number, room: number) =>
  estimate(text) * size > room ? { squeeze: room } : {}

const unitHeight = ({ unitHeights }: Frame, shape: Shape): number => {
  if (shape.other) return unitHeights.open
  return shape.unclear ? unitHeights.longer : unitHeights.closed
}

/** The options of the list in a row, and the ones the reader added below. */
const placeOptions = (
  frame: Frame,
  { units, fields }: SchemaFormSpec,
  shape: Shape,
  top: number,
  bottom: number,
): CodeLine[] => {
  const size = frame.font.type
  const isWide = frame.gutter > 0
  const start = isWide ? 8 : 6 + widthOf(`${fields.unit.name} `, size) + 2
  const options = listUnits(units, shape)
  return options.map((text, index) => {
    const isNew = index >= units.length
    const row = isWide && isNew ? options.slice(units.length) : options
    const before = row.slice(0, row.indexOf(text)).join(' ')
    return {
      id: text,
      text,
      x: start + (before ? widthOf(`${before} `, size) : 0),
      y: isWide ? top + (isNew ? 51 : 36) : bottom - 8,
      anchor: 'start',
      look: isNew ? 'new' : 'type',
    }
  })
}

const drawBands = (
  frame: Frame,
  spec: SchemaFormSpec,
  shape: Shape,
): BandView[] => {
  const { bands, gutter, width } = frame
  const isWide = gutter > 0
  const nameIt = (text: string, top: number, height: number): CodeLine => ({
    id: 'name',
    text,
    x: isWide ? 8 : 6,
    y: isWide ? top + 19 : top + height - 8,
    anchor: 'start',
    look: 'name',
  })
  const presence = (
    id: 'order' | 'total',
    type: 'string' | 'number',
  ): BandView => {
    const { top, height } = bands[id]
    return {
      id,
      top,
      height,
      lines: [
        nameIt(spec.fields[id].name, top, height),
        {
          id: 'type',
          text: typeOf(type, shape[id]),
          x: isWide ? 8 : width - 6,
          y: isWide ? top + 36 : top + height - 8,
          anchor: isWide ? 'start' : 'end',
          look: shape[id] === 'nullable' ? 'new' : 'type',
        },
      ],
    }
  }
  const { top } = bands.unit
  const height = unitHeight(frame, shape)
  const at = spec.invoices.findIndex(({ unit }) => unit.kind === 'unlisted')
  const { paper, slot, detail } = frame
  // On a phone, the name of the second field goes beside its only value.
  const isLeft = at < 2
  const besideX =
    at * (paper.width + paper.gap) +
    (paper.width - slot.width) / 2 +
    (isLeft ? slot.width + 8 : -8)
  return [
    presence('order', 'string'),
    {
      id: 'unit',
      top,
      height,
      lines: [
        nameIt(spec.fields.unit.name, top, height),
        ...placeOptions(frame, spec, shape, top, top + height),
        ...(shape.other
          ? [
              {
                id: 'detail',
                text: spec.fields.detail,
                x: isWide ? 8 : besideX,
                y: top + detail.top + detail.height / 2 + 5,
                anchor: isWide || isLeft ? 'start' : 'end',
                look: 'name',
              } as const,
            ]
          : []),
      ],
    },
    presence('total', 'number'),
  ]
}

const drawPaper = (
  frame: Frame,
  spec: SchemaFormSpec,
  invoice: Invoice,
  index: number,
  { shape, pick: picked }: SchemaFormState,
  locale: Locale,
): PaperView => {
  const { paper, slot, detail, print, bands, gutter } = frame
  const x = gutter + index * (paper.width + paper.gap)
  const [left, right] = [x + paper.pad, x + paper.width - paper.pad]
  const record = extract(invoice, shape, locale)
  const slotX = x + (paper.width - slot.width) / 2
  const word = (key: 'orderMark' | 'goods' | 'delivery' | 'total') =>
    pick(SCHEMA_FORM_TEXT[key], locale)

  const slotIn = (
    id: 'order' | 'unit' | 'total',
    { value, verdict }: Cell,
    printedAt: number | null,
    badge: SlotView['badge'] = BADGES[verdict],
  ): SlotView => {
    const y = bands[id].top + slot.top
    return {
      id,
      x: slotX,
      y,
      width: slot.width,
      height: slot.height,
      text: String(value),
      verdict,
      badge,
      link:
        printedAt === null
          ? null
          : { x: x + paper.width / 2, from: printedAt + 5, to: y },
    }
  }
  const isWide = gutter > 0
  const isPicked = picked === invoice.id
  const amount = (
    id: 'goods' | 'delivery' | 'total',
    value: number,
  ): PrintedLine[] => {
    const isTotal = id === 'total'
    const shared = {
      y: print[id],
      mark: isTotal ? 'read' : 'none',
      isStrong: isTotal,
    } as const
    return [
      ...(isWide || isTotal
        ? [
            {
              ...shared,
              id: `${id}-name`,
              text: word(id),
              x: left,
              anchor: 'start',
              mark: 'none',
            } as const,
          ]
        : []),
      { ...shared, id, text: String(value), x: right, anchor: 'end' },
    ]
  }
  const order = invoice.order?.[locale]
  return {
    id: invoice.id,
    x,
    width: paper.width,
    outline: tearPaper(x, paper.width, print.end),
    lines: [
      {
        id: 'order',
        text: order ?? word('orderMark'),
        x: left,
        y: print.order,
        anchor: 'start',
        mark: order ? 'read' : 'none',
      },
      {
        id: 'item',
        text: invoice.item[locale],
        ...squeezeIn(invoice.item[locale], frame.font.print, right - left),
        x: left,
        y: print.item,
        anchor: 'start',
        mark: 'none',
      },
      {
        id: 'quantity',
        text: invoice.quantity[locale],
        ...squeezeIn(invoice.quantity[locale], frame.font.print, right - left),
        x: left,
        y: print.quantity,
        anchor: 'start',
        mark: record.unit.verdict === 'wrong' ? 'forced' : 'read',
      },
      ...amount('goods', invoice.amounts[0]),
      ...amount('delivery', invoice.amounts[1]),
      ...amount('total', invoice.total),
    ],
    rules: [
      { id: 'name', y: print.rule },
      { id: 'total', y: print.totalRule },
    ],
    blank: order
      ? null
      : { from: left + frame.font.print * 1.7, to: right, y: print.order + 1 },
    slots: [
      slotIn('order', record.order, order ? print.order : null),
      slotIn('unit', record.unit, print.quantity),
      ...(record.detail === null
        ? []
        : [
            {
              id: 'detail',
              x: slotX,
              y: bands.unit.top + detail.top,
              width: slot.width,
              height: detail.height,
              text: record.detail,
              verdict: 'honest',
              badge: null,
              link: null,
            } as const,
          ]),
      slotIn(
        'total',
        record.total,
        print.total,
        isPicked ? (addsUp(invoice) ? 'good' : 'bad') : null,
      ),
    ],
    sum: isPicked
      ? {
          text: fillText(pick(SCHEMA_FORM_TEXT.sum, locale), {
            n: sumOf(invoice),
          }),
          isRight: addsUp(invoice),
          x: right,
          y: print.sum,
        }
      : null,
    fits: conforms(record, spec.units, shape),
    isFaithful: isFaithful(record),
  }
}

const placeSpots = (
  { width, height, gutter, paper, print, font, spotEnd }: Frame,
  { invoices }: SchemaFormSpec,
): Spot[] => {
  const top = print.goods - font.print * 1.25
  const percent = (value: number, of: number) => round((value / of) * 100)
  return invoices.map(({ id }, index) => ({
    id,
    left: percent(gutter + index * (paper.width + paper.gap), width),
    top: percent(top, height),
    width: percent(paper.width, width),
    height: percent(spotEnd - top, height),
  }))
}

export const drawForm = (
  frame: Frame,
  spec: SchemaFormSpec,
  state: SchemaFormState,
  locale: Locale,
): Drawing => ({
  frame,
  bands: drawBands(frame, spec, state.shape),
  papers: spec.invoices.map((invoice, index) =>
    drawPaper(frame, spec, invoice, index, state, locale),
  ),
  spots: placeSpots(frame, spec),
})
