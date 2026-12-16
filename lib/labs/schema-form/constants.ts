import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type { Frame, Verdict } from '@/lib/labs/schema-form/types'

/** The two options that open a closed list, as code writes them. */
export const OTHER = 'other'
export const UNCLEAR = 'unclear'

/**
 * The papers go from the name down to the total, and the bands of the schema
 * cross them under each printed value. On a phone the drawing is 309px wide,
 * and 254px on a very small one, where its text is still 12px.
 */
export const FRAMES = {
  narrow: {
    width: 310,
    height: 456,
    gutter: 0,
    paper: { width: 73, gap: 6, pad: 5 },
    slot: { width: 67, height: 24, top: 5 },
    detail: { height: 22, top: 33 },
    font: { name: 14.5, print: 14.5, code: 14.5, type: 14.5 },
    print: {
      name: 18,
      rule: 25,
      order: 43,
      item: 121,
      quantity: 138,
      goods: 242,
      delivery: 258,
      totalRule: 263,
      total: 278,
      sum: 356,
      end: 363,
    },
    bands: {
      order: { top: 51, height: 53 },
      unit: { top: 146, height: 53 },
      total: { top: 286, height: 53 },
    },
    unitHeights: { closed: 53, longer: 53, open: 80 },
    checks: { fits: 404, faithful: 446, label: -16, radius: 8 },
    spotEnd: 319,
  },
  wide: {
    width: 640,
    height: 446,
    gutter: 140,
    paper: { width: 115, gap: 10, pad: 10 },
    slot: { width: 99, height: 28, top: 9 },
    detail: { height: 26, top: 52 },
    font: { name: 15, print: 14, code: 13.5, type: 12 },
    print: {
      name: 23,
      rule: 32,
      order: 53,
      item: 128,
      quantity: 146,
      goods: 261,
      delivery: 279,
      totalRule: 286,
      total: 302,
      sum: 376,
      end: 386,
    },
    bands: {
      order: { top: 62, height: 46 },
      unit: { top: 155, height: 46 },
      total: { top: 311, height: 46 },
    },
    unitHeights: { closed: 46, longer: 58, open: 86 },
    checks: { fits: 409, faithful: 434, label: 5, radius: 9 },
    spotEnd: 386,
  },
} satisfies Record<string, Frame>

/** How wide a character of code is, for its font size. */
export const CODE_WIDTH = 0.6

/** In seconds, as Motion takes it. */
export const MOVE_TRANSITION: Transition = { duration: 0.35, ease: 'easeOut' }

/** What was read is quiet. The rest says what it is with its line and sign. */
export const SLOT_LOOKS: Record<
  Verdict,
  { box: string; text: string; link: string }
> = {
  read: {
    box: 'fill-card stroke-signal/70',
    text: 'fill-foreground',
    link: 'stroke-signal',
  },
  honest: {
    box: 'fill-card stroke-success',
    text: 'fill-foreground font-semibold',
    link: 'stroke-signal',
  },
  wrong: {
    box: 'fill-card stroke-destructive',
    text: 'fill-destructive font-semibold',
    link: 'stroke-destructive',
  },
}

/**
 * Where a value comes from as it enters a record: down from the paper, or out
 * of nowhere.
 */
export const SLOT_MOVES: Record<
  Verdict,
  { opacity: number; y: number; scale: number }
> = {
  read: { opacity: 0, y: -24, scale: 1 },
  honest: { opacity: 0, y: -24, scale: 1 },
  wrong: { opacity: 0, y: 0, scale: 1.6 },
}

export const SCHEMA_FORM_TEXT = {
  title: {
    es: 'Un esquema sobre cuatro facturas',
    en: 'One schema over four invoices',
  },
  task: {
    es: 'Cambie el esquema y vea qué guarda Claude de cada factura.',
    en: 'Change the schema and see what Claude records from each invoice.',
  },

  required: { es: 'Obligatorio', en: 'Required' },
  nullable: { es: 'Admite null', en: 'Nullable' },
  withOption: { es: 'Con {option}', en: 'With {option}' },

  fits: { es: 'Cumple el esquema', en: 'Fits the schema' },
  faithful: { es: 'Fiel a la factura', en: 'True to the invoice' },

  /** What every invoice prints before its order number. */
  orderMark: { es: 'OC', en: 'PO' },
  goods: { es: 'Material', en: 'Goods' },
  delivery: { es: 'Envío', en: 'Delivery' },
  total: { es: 'Total', en: 'Total' },
  sum: { es: 'suma {n}', en: 'sum {n}' },

  // What the last choice did, beside it.
  orderNull: {
    es: '{supplier} no trae número de orden. El registro lo dice con null, y quien lo lea sabe que falta.',
    en: '{supplier} has no order number. The record says so with null, and whoever reads it knows it is missing.',
  },
  orderMadeUp: {
    es: 'El campo exige un texto, y {supplier} no trae número de orden. Claude llenó el hueco con {value}, que no está en la factura.',
    en: 'The field requires a string, and {supplier} has no order number. Claude filled the gap with {value}, which isn’t on the invoice.',
  },
  otherOn: {
    es: '«{quantity}» no cabe en ninguna unidad de la lista. El registro lo dice con other, y {detail} conserva la palabra de la factura: {word}.',
    en: '“{quantity}” matches no unit on the list. The record says so with other, and {detail} keeps the invoice’s own word: {word}.',
  },
  otherOff: {
    es: '«{quantity}» no cabe en ninguna unidad de la lista, y Claude tiene que elegir una opción. Guardó {value}, y la factura no dice eso.',
    en: '“{quantity}” matches no unit on the list, and Claude has to choose an option. It recorded {value}, and the invoice doesn’t say that.',
  },
  unclearOn: {
    es: '«{quantity}» se puede leer como {a} o como {b}. Con unclear, el registro avisa de la duda y una persona puede revisarla.',
    en: '“{quantity}” can be read as {a} or as {b}. With unclear, the record flags the doubt and a person can look into it.',
  },
  unclearOff: {
    es: '«{quantity}» se puede leer como {a} o como {b}. Sin unclear, Claude tiene que elegir. Guardó {value}, y el registro no avisa de la duda.',
    en: '“{quantity}” can be read as {a} or as {b}. Without unclear, Claude has to choose. It recorded {value}, and the record doesn’t flag the doubt.',
  },
  totalNull: {
    es: 'Las {n} facturas traen total, así que ningún registro cambió. El programa que los lee tiene que prever ahora un null que no hace falta.',
    en: 'All {n} invoices have a total, so no record changed. The program that reads them now has to handle a null that isn’t needed.',
  },
  totalRequired: {
    es: 'Las {n} facturas traen total. Exigirlo no empuja a Claude a inventar nada.',
    en: 'All {n} invoices have a total. Requiring it doesn’t push Claude to make anything up.',
  },
  addsUp: {
    es: 'No es {supplier}: {a} + {b} son {sum}, igual que su total.',
    en: 'It isn’t {supplier}: {a} + {b} is {sum}, the same as its total.',
  },
  odd: {
    es: 'Es {supplier}: {a} + {b} son {sum}, y su total dice {total}.',
    en: 'It’s {supplier}: {a} + {b} is {sum}, and its total says {total}.',
  },

  // How the records are now.
  someWrong: {
    es: '{wrong} de los {total} registros guardan algo que su factura no dice. Los {total} cumplen el esquema.',
    en: '{wrong} of the {total} records hold something their invoice doesn’t say. All {total} fit the schema.',
  },
  oneWrong: {
    es: '1 de los {total} registros guarda algo que su factura no dice. Los {total} cumplen el esquema.',
    en: '1 of the {total} records holds something its invoice doesn’t say. All {total} fit the schema.',
  },
  noneWrong: {
    es: 'Los {total} registros son fieles a su factura y cumplen el esquema.',
    en: 'All {total} records are true to their invoices and fit the schema.',
  },
  lost: {
    es: 'Sin other, «{quantity}» también quedó en unclear. La factura es clara, y su palabra ({word}) se perdió.',
    en: 'Without other, “{quantity}” went to unclear too. The invoice is clear, and its word ({word}) is lost.',
  },
  loose: {
    es: 'Queda un ajuste: todas las facturas traen {name}, y ese campo no necesita null.',
    en: 'One thing is left: every invoice has {name}, so that field doesn’t need null.',
  },
  found: {
    es: 'El registro de {supplier} cumple el esquema y es fiel a la factura. El error ya venía en ella.',
    en: 'The {supplier} record fits the schema and is true to the invoice. The mistake was already there.',
  },

  goalShape: {
    es: 'Logre que los registros guarden solo lo que dice su factura. Admita null únicamente donde el dato puede faltar.',
    en: 'Get the records to hold only what their invoices say. Allow null only where a value can be missing.',
  },
  goalPick: {
    es: 'El esquema ya está bien. Un registro guarda un total que no cuadra, y el esquema lo acepta. Elíjalo en el dibujo.',
    en: 'The schema is now correct. One record holds a total that doesn’t add up, and the schema accepts it. Choose it in the drawing.',
  },
  goalFound: {
    es: 'El esquema quitó los datos inventados, pero del total solo pide que sea un número. Revisar la suma le toca a su código.',
    en: 'The schema removed the made-up values, but all it asks of the total is to be a number. Checking the sum is up to your code.',
  },
  picks: {
    es: 'El total que no cuadra',
    en: 'The total that doesn’t add up',
  },
  pick: {
    es: '{supplier}: {a} + {b}, total {total}',
    en: '{supplier}: {a} + {b}, total {total}',
  },

  drawing: {
    es: '{total} facturas y lo que guarda el registro de cada una. {records}',
    en: '{total} invoices and what the record of each one holds. {records}',
  },
  drawnRecord: {
    es: '{supplier}: {cells}. Cumple el esquema y {faithful}.',
    en: '{supplier}: {cells}. It fits the schema and {faithful}.',
  },
  drawnFaithful: { es: 'es fiel a la factura', en: 'is true to the invoice' },
  drawnUnfaithful: {
    es: 'no es fiel a la factura',
    en: 'is not true to the invoice',
  },
  drawnCell: { es: '{name} {value}', en: '{name} {value}' },
  drawnWrongOrder: {
    es: '{name} {value}, que la factura no trae',
    en: '{name} {value}, which the invoice doesn’t have',
  },
  drawnUnit: {
    es: '{name} {value} por «{quantity}»',
    en: '{name} {value} for “{quantity}”',
  },
  drawnSum: {
    es: '{name} {value}, y sus importes suman {sum}',
    en: '{name} {value}, and its amounts add up to {sum}',
  },

  simulated: {
    es: 'Las empresas y las facturas son inventadas, y los registros salen de reglas escritas para esta lección. Aquí siempre cumplen el esquema, como con strict: true. Un modelo real no siempre inventa lo que falta: un campo obligatorio lo empuja a hacerlo, y null le da otra salida.',
    en: 'The companies and invoices are invented, and the records come from rules written for this lesson. Here they always fit the schema, as with strict: true. A real model doesn’t always make up what is missing: a required field pushes it to, and null gives it another way out.',
  },
} satisfies Record<string, Localized>
