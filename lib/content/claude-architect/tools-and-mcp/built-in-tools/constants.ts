import type { Lesson } from '@/lib/content/schema'

export const BUILT_IN_TOOLS: Lesson = {
  id: 'built-in-tools',
  title: {
    es: 'Buscar, leer y editar sin abrir todo el proyecto',
    en: 'Search, read and edit without opening the whole project',
  },
  summary: {
    es: 'Samuel pide cambiar un número y Claude cambia dos, después de abrir todo el programa. Al terminar sabrá qué herramienta elegir para cada tarea, cómo seguir una función que cambia de nombre y qué hacer cuando Edit falla.',
    en: 'Samuel asks for one number to change and Claude changes two, after opening the whole program. By the end you’ll know which tool to choose for each task, how to follow a function whose name changes, and what to do when Edit fails.',
  },
  minutes: 30,
  reviewed: '2026-12-16',
  objectives: [
    {
      id: 'choose-tool',
      text: {
        es: 'Elegir entre Grep, Glob, Read, Edit, Write y Bash según lo que ya se sabe y lo que hay que hacer.',
        en: 'Choose among Grep, Glob, Read, Edit, Write and Bash from what you already know and what has to be done.',
      },
      tasks: ['2.5'],
      sections: ['inside-or-name', 'run-and-create'],
    },
    {
      id: 'explore-from-entry',
      text: {
        es: 'Entender un programa paso a paso: encontrar un punto de entrada con Grep y seguir las importaciones con Read.',
        en: 'Understand a program step by step: find an entry point with Grep and follow the imports with Read.',
      },
      tasks: ['2.5'],
      sections: ['read-everything-first', 'follow-the-code'],
    },
    {
      id: 'trace-names',
      text: {
        es: 'Encontrar todos los usos de una función que se exporta con otros nombres.',
        en: 'Find every use of a function that is exported under other names.',
      },
      tasks: ['2.5'],
      sections: ['follow-the-code'],
    },
    {
      id: 'fix-edit',
      text: {
        es: 'Cambiar una parte de un archivo con Edit y elegir la alternativa cuando el texto no es único.',
        en: 'Change part of a file with Edit and choose the alternative when the text isn’t unique.',
      },
      tasks: ['2.5'],
      sections: ['edit-needs-one-match'],
    },
  ],
  sections: [
    {
      id: 'read-everything-first',
      title: {
        es: 'Abrir todo antes de buscar gasta el contexto',
        en: 'Opening everything before searching uses up the context',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Samuel mantiene un programa que vende entradas para conciertos y cine. Trabaja con Claude Code, el agente de Anthropic que lee el código, lo cambia y ejecuta comandos. Esta mañana le escribió: «Lea todo el proyecto y suba el cargo por servicio de 8% a 9%». Claude abrió los archivos uno por uno y al final hizo el cambio. El cargo quedó en 9%, y el costo de envío también, aunque nadie lo había pedido.',
            en: 'Samuel maintains a program that sells tickets for concerts and movies. He works with Claude Code, Anthropic’s agent that reads code, changes it and runs commands. This morning he wrote: “Read the whole project and raise the service fee from 8% to 9%.” Claude opened the files one by one and made the change at the end. The fee went to 9%, and so did the delivery cost, which nobody had asked for.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Samuel deshizo el cambio y revisó la sesión. Casi todo lo que Claude había leído no tenía relación con el cargo. Cada archivo abierto ocupa parte de su [[context-window|ventana de contexto]] (context window), el espacio limitado que comparten la conversación, los archivos y las respuestas de las herramientas.[^cc-how-it-works] Cuanto más se llena, peor recuerda un modelo lo que hay en ella.[^eng-context-engineering]',
            en: 'Samuel undid the change and looked through the session. Most of what Claude had read had nothing to do with the fee. Each file it opens takes up part of its [[context-window|context window]] (ventana de contexto), the limited space shared by the conversation, the files and what the tools return.[^cc-how-it-works] The fuller it gets, the worse a model recalls what is in it.[^eng-context-engineering]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Samuel abre una sesión nueva. Esta vez, Claude buscará antes de abrir, con las [[built-in-tools|herramientas integradas]] (built-in tools), las que Claude Code ya trae. El laboratorio usa cuatro:',
            en: 'Samuel opens a new session. This time Claude will search before it opens anything, with the [[built-in-tools|built-in tools]] (herramientas integradas), the ones that come with Claude Code. The lab uses four:',
          },
        },
        {
          kind: 'list',
          ordered: false,
          items: [
            {
              es: '**Glob** busca archivos por su nombre o su ruta.',
              en: '**Glob** finds files by their name or path.',
            },
            {
              es: '**Grep** busca un texto dentro de los archivos.',
              en: '**Grep** finds text inside files.',
            },
            {
              es: '**Read** abre un archivo.',
              en: '**Read** opens a file.',
            },
            {
              es: '**Edit** cambia un texto de un archivo por otro.',
              en: '**Edit** replaces one piece of text in a file with another.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: 'El programa del laboratorio tiene doce archivos, y el trabajo, cuatro pasos. En cada paso, elija una herramienta y qué pedirle. En el primero, pruebe con Glob y después con Grep, y compare lo que devuelven. En el segundo, mire qué hace `src/pricing/index.ts` con el nombre de la función antes de responder. Trate de terminar con 550 tokens o menos (un token es un trozo corto de texto).',
            en: 'The program in the lab has twelve files, and the job has four steps. At each step, choose a tool and what to ask it for. In the first one, try Glob and then Grep, and compare what they return. In the second, look at what `src/pricing/index.ts` does with the function’s name before you answer. Try to finish with 550 tokens or fewer (a token is a short piece of text).',
          },
        },
        {
          kind: 'lab',
          lab: {
            id: 'code-explorer',
            story: {
              es: 'Samuel le pide a Claude que suba de 8% a 9% el cargo por servicio de su programa de venta de entradas.',
              en: 'Samuel asks Claude to raise the service fee in his ticket sales program from 8% to 9%.',
            },
            files: [
              {
                path: 'src/emails/receipt.ts',
                code: [
                  "import { bookingFee, deliveryFee, subtotal } from '../pricing'",
                  "import type { Order } from '../sales/cart'",
                  '',
                  'const line = (label: string, amount: number) =>',
                  '  `${label.padEnd(20)}${amount.toFixed(2)}`',
                  '',
                  'export function receipt(order: Order, seller: string) {',
                  '  const { price, seats, isMailed } = order',
                  '  const base = subtotal(price, seats)',
                  '  const fee = bookingFee(price, seats)',
                  '  const mail = isMailed ? deliveryFee(price) : 0',
                  '',
                  '  return [',
                  '    `Order ${order.id}`,',
                  '    `Event: ${order.event}`,',
                  '    `Sold by: ${seller}`,',
                  "    '',",
                  '    line(`${seats} tickets`, base),',
                  "    line('Service', fee),",
                  "    line('Delivery', mail),",
                  "    line('Total', base + fee + mail),",
                  "    '',",
                  "    'Show this message at the door.',",
                  "    'You can return your tickets up to 7 days before.',",
                  "  ].join('\\n')",
                  '}',
                ],
              },
              {
                path: 'src/emails/reminder.ts',
                code: [
                  "import type { Order } from '../sales/cart'",
                  '',
                  'const HOUR = 60 * 60 * 1000',
                  '',
                  'export type Reminder = { to: string; subject: string; body: string }',
                  '',
                  'export function isDue(startsAt: Date, now: Date) {',
                  '  const hours = (startsAt.getTime() - now.getTime()) / HOUR',
                  '  return hours > 0 && hours <= 24',
                  '}',
                  '',
                  'export function reminder(order: Order, doors: string): Reminder {',
                  "  const tickets = order.seats === 1 ? 'ticket' : 'tickets'",
                  '  return {',
                  '    to: order.email,',
                  '    subject: `Tomorrow: ${order.event}`,',
                  '    body: [',
                  '      `You have ${order.seats} ${tickets} for ${order.event}.`,',
                  '      `Doors open at ${doors}.`,',
                  "      'Bring the code we sent you, printed or on your phone.',",
                  "      'If you cannot come, give your tickets to a friend.',",
                  "      'Their name does not have to be on the order.',",
                  "    ].join('\\n'),",
                  '  }',
                  '}',
                ],
              },
              {
                path: 'src/events/seats.ts',
                code: [
                  'export type Seat = { row: string; number: number; isSold: boolean }',
                  '',
                  "const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']",
                  '',
                  'export function buildRoom(perRow: number): Seat[] {',
                  '  return ROWS.flatMap((row) =>',
                  '    Array.from({ length: perRow }, (_, index) => ({',
                  '      row,',
                  '      number: index + 1,',
                  '      isSold: false,',
                  '    })),',
                  '  )',
                  '}',
                  '',
                  'export function freeSeats(room: Seat[]) {',
                  '  return room.filter((seat) => !seat.isSold)',
                  '}',
                  '',
                  'export function findTogether(room: Seat[], count: number) {',
                  '  for (const row of ROWS) {',
                  '    const free = freeSeats(room).filter((seat) => seat.row === row)',
                  '    const start = free.findIndex((seat, index) => {',
                  '      const last = free[index + count - 1]',
                  '      return last?.number === seat.number + count - 1',
                  '    })',
                  '    if (start >= 0) return free.slice(start, start + count)',
                  '  }',
                  '  return []',
                  '}',
                ],
              },
              {
                path: 'src/events/seats.test.ts',
                code: [
                  "import { expect, it } from 'vitest'",
                  '',
                  "import { buildRoom, findTogether, freeSeats } from './seats'",
                  '',
                  "it('builds eight rows', () => {",
                  '  expect(buildRoom(10)).toHaveLength(80)',
                  '})',
                  '',
                  "it('leaves out the seats that were sold', () => {",
                  '  const room = buildRoom(2)',
                  '  const [first] = room',
                  '  if (first) first.isSold = true',
                  '  expect(freeSeats(room)).toHaveLength(15)',
                  '})',
                  '',
                  "it('keeps a group together', () => {",
                  '  const seats = findTogether(buildRoom(6), 4)',
                  '  expect(seats.map((seat) => seat.number)).toEqual([1, 2, 3, 4])',
                  '})',
                  '',
                  "it('finds nothing when the group is too big', () => {",
                  '  expect(findTogether(buildRoom(6), 7)).toEqual([])',
                  '})',
                ],
              },
              {
                path: 'src/pricing/amounts.ts',
                code: [
                  'const CENTS = 100',
                  '',
                  'const toCents = (value: number) =>',
                  '  Math.round(value * CENTS) / CENTS',
                  '',
                  'export function serviceFee(price: number, seats: number) {',
                  '  const rate = 0.08',
                  '  return toCents(price * seats * rate)',
                  '}',
                  '',
                  'export function deliveryFee(price: number) {',
                  '  const rate = 0.08',
                  '  return toCents(price * rate)',
                  '}',
                  '',
                  'export function subtotal(price: number, seats: number) {',
                  '  return toCents(price * seats)',
                  '}',
                  '',
                  'export function perSeat(total: number, seats: number) {',
                  '  return seats > 0 ? toCents(total / seats) : 0',
                  '}',
                ],
              },
              {
                path: 'src/pricing/coupons.ts',
                code: [
                  'export type Coupon = {',
                  '  code: string',
                  '  percent: number',
                  '  endsAt: string',
                  '  minimum?: number',
                  '}',
                  '',
                  'const COUPONS: Coupon[] = [',
                  "  { code: 'EARLY', percent: 15, endsAt: '2027-03-01' },",
                  "  { code: 'STUDENT', percent: 20, endsAt: '2027-12-31' },",
                  "  { code: 'TEN', percent: 10, endsAt: '2027-06-30', minimum: 50 },",
                  ']',
                  '',
                  'export function findCoupon(code: string, today: string) {',
                  '  const wanted = code.trim().toUpperCase()',
                  '  const coupon = COUPONS.find((item) => item.code === wanted)',
                  '  return coupon && coupon.endsAt >= today ? coupon : null',
                  '}',
                  '',
                  'export function applyCoupon(amount: number, coupon: Coupon | null) {',
                  '  if (!coupon || amount < (coupon.minimum ?? 0)) return amount',
                  '  return Math.round(amount * (100 - coupon.percent)) / 100',
                  '}',
                ],
              },
              {
                path: 'src/pricing/index.ts',
                code: [
                  "export { serviceFee as bookingFee, deliveryFee } from './amounts'",
                  "export { perSeat, subtotal } from './amounts'",
                  "export { applyCoupon, findCoupon } from './coupons'",
                  "export type { Coupon } from './coupons'",
                ],
              },
              {
                path: 'src/sales/cart.ts',
                code: [
                  "import { applyCoupon, bookingFee } from '../pricing'",
                  "import { deliveryFee, subtotal } from '../pricing'",
                  "import type { Coupon } from '../pricing'",
                  '',
                  'export type Order = {',
                  '  id: string',
                  '  email: string',
                  '  event: string',
                  '  price: number',
                  '  seats: number',
                  '  isMailed: boolean',
                  '}',
                  '',
                  'export function cartTotal(order: Order, coupon: Coupon | null) {',
                  '  const { price, seats, isMailed } = order',
                  '  const base = applyCoupon(subtotal(price, seats), coupon)',
                  '  const fee = bookingFee(price, seats)',
                  '  return base + fee + (isMailed ? deliveryFee(price) : 0)',
                  '}',
                  '',
                  'export function checkSeats(order: Order, left: number) {',
                  "  if (order.seats < 1) return 'Choose at least one ticket.'",
                  "  if (order.seats > 8) return 'For more than 8 tickets, write to us.'",
                  '  return order.seats > left ? `Tickets left: ${left}.` : null',
                  '}',
                ],
              },
              {
                path: 'src/sales/cart.test.ts',
                code: [
                  "import { expect, it } from 'vitest'",
                  '',
                  "import { cartTotal, checkSeats, type Order } from './cart'",
                  '',
                  'const order: Order = {',
                  "  id: 'T-1041',",
                  "  email: 'ana@example.com',",
                  "  event: 'Jazz by the river',",
                  '  price: 50,',
                  '  seats: 2,',
                  '  isMailed: false,',
                  '}',
                  '',
                  "it('adds the fee to the tickets', () => {",
                  '  expect(cartTotal(order, null)).toBe(108)',
                  '})',
                  '',
                  "it('takes the coupon off the tickets only', () => {",
                  "  const coupon = { code: 'TEN', percent: 10, endsAt: '2027-06-30' }",
                  '  expect(cartTotal(order, coupon)).toBe(98)',
                  '})',
                  '',
                  "it('stops at the seats that are left', () => {",
                  "  expect(checkSeats(order, 1)).toBe('Tickets left: 1.')",
                  '})',
                ],
              },
              {
                path: 'src/sales/groups.ts',
                code: [
                  "import { bookingFee, perSeat, subtotal } from '../pricing'",
                  '',
                  'const STEPS = [',
                  '  { from: 50, percent: 20 },',
                  '  { from: 20, percent: 10 },',
                  '  { from: 9, percent: 5 },',
                  ']',
                  '',
                  'export type Quote = { total: number; each: number; until: string }',
                  '',
                  'export function groupDiscount(seats: number) {',
                  '  return STEPS.find((step) => seats >= step.from)?.percent ?? 0',
                  '}',
                  '',
                  'export function groupQuote(',
                  '  price: number,',
                  '  seats: number,',
                  '  until: string,',
                  '): Quote {',
                  '  const base = subtotal(price, seats)',
                  '  const discount = (base * groupDiscount(seats)) / 100',
                  '  const total = base - discount + bookingFee(price, seats)',
                  '  return { total, each: perSeat(total, seats), until }',
                  '}',
                ],
              },
              {
                path: 'src/sales/refunds.ts',
                code: [
                  "import { serviceFee } from '../pricing/amounts'",
                  "import type { Order } from './cart'",
                  '',
                  'const DAY = 24 * 60 * 60 * 1000',
                  '',
                  'export function daysLeft(startsAt: Date, now: Date) {',
                  '  return Math.floor((startsAt.getTime() - now.getTime()) / DAY)',
                  '}',
                  '',
                  'export function canReturn(startsAt: Date, now: Date) {',
                  '  return daysLeft(startsAt, now) >= 7',
                  '}',
                  '',
                  'export function refundTotal(order: Order, isCanceled: boolean) {',
                  '  const paid = order.price * order.seats',
                  '  if (!isCanceled) return paid',
                  '  return paid + serviceFee(order.price, order.seats)',
                  '}',
                  '',
                  'export function refundNote(total: number, isCanceled: boolean) {',
                  '  return isCanceled',
                  '    ? `The event was canceled. You get back ${total}.`',
                  '    : `You returned your tickets. You get back ${total}.`',
                  '}',
                ],
              },
              {
                path: 'src/sales/refunds.test.ts',
                code: [
                  "import { expect, it } from 'vitest'",
                  '',
                  "import { canReturn, refundTotal } from './refunds'",
                  '',
                  'const order = {',
                  "  id: 'T-1042',",
                  "  email: 'luis@example.com',",
                  "  event: 'Open air cinema',",
                  '  price: 25,',
                  '  seats: 4,',
                  '  isMailed: false,',
                  '}',
                  '',
                  "it('keeps the fee when the buyer changes plans', () => {",
                  '  expect(refundTotal(order, false)).toBe(100)',
                  '})',
                  '',
                  "it('returns everything when the event is canceled', () => {",
                  '  expect(refundTotal(order, true)).toBe(108)',
                  '})',
                  '',
                  "it('closes a week before the event', () => {",
                  "  const day = new Date('2027-05-10')",
                  "  expect(canReturn(day, new Date('2027-05-04'))).toBe(false)",
                  '})',
                ],
              },
            ],
            globs: [
              {
                text: '**/*serviceFee*',
                note: {
                  es: 'Ese nombre está escrito dentro de un archivo.',
                  en: 'That name is written inside a file.',
                },
              },
              {
                text: 'tests/**',
                note: {
                  es: 'Aquí no hay una carpeta tests: cada prueba está junto al archivo que prueba.',
                  en: 'There is no tests folder here: each test sits next to the file it tests.',
                },
              },
              {
                text: 'src/pricing/*',
              },
              {
                text: '**/*.test.ts',
              },
            ],
            greps: [
              {
                text: 'serviceFee',
              },
              {
                text: 'deliveryFee',
                note: {
                  es: 'Es otra función, la del costo de envío.',
                  en: 'It is another function, the one for delivery.',
                },
              },
              {
                text: 'bookingFee',
              },
              {
                text: '.test.ts',
                note: {
                  es: 'Para buscar por nombre está Glob.',
                  en: 'Glob is the one that looks for names.',
                },
              },
            ],
            steps: [
              {
                id: 'where',
                kind: 'line',
                ask: {
                  es: '¿En qué archivo está serviceFee, la función que calcula el cargo?',
                  en: 'Which file has serviceFee, the function that works out the fee?',
                },
                file: 'src/pricing/amounts.ts',
                text: 'function serviceFee(',
              },
              {
                id: 'who',
                kind: 'calls',
                ask: {
                  es: '¿Qué archivos llaman a esa función? Samuel probará cada uno.',
                  en: 'Which files call that function? Samuel will test each one.',
                },
                names: ['serviceFee', 'bookingFee'],
                missed: {
                  es: 'Samuel no los probaría después del cambio.',
                  en: 'Samuel would not test them after the change.',
                },
              },
              {
                id: 'change',
                kind: 'edit',
                ask: {
                  es: 'Cambie 0.08 por 0.09, solo en el cargo por servicio.',
                  en: 'Change 0.08 to 0.09, only in the service fee.',
                },
                file: 'src/pricing/amounts.ts',
                right: 'function',
                edits: [
                  {
                    id: 'line',
                    label: {
                      es: 'Solo la línea de 0.08',
                      en: 'Only the 0.08 line',
                    },
                    from: ['  const rate = 0.08'],
                    to: ['  const rate = 0.09'],
                    says: {
                      es: 'Una es del cargo por servicio y la otra, del envío.',
                      en: 'One belongs to the service fee and the other to delivery.',
                    },
                  },
                  {
                    id: 'every',
                    label: {
                      es: 'La línea, con replace_all',
                      en: 'The line, with replace_all',
                    },
                    from: ['  const rate = 0.08'],
                    to: ['  const rate = 0.09'],
                    all: true,
                    says: {
                      es: 'El envío también subió a 9%, y nadie lo pidió. Samuel deshace el cambio.',
                      en: 'Delivery went up to 9% too, and nobody asked for that. Samuel undoes the change.',
                    },
                  },
                  {
                    id: 'function',
                    label: {
                      es: 'La línea y su función',
                      en: 'The line and its function',
                    },
                    from: [
                      'export function serviceFee(price: number, seats: number) {',
                      '  const rate = 0.08',
                    ],
                    to: [
                      'export function serviceFee(price: number, seats: number) {',
                      '  const rate = 0.09',
                    ],
                    says: {
                      es: 'El cargo por servicio ya es de 9% y el envío sigue en 8%.',
                      en: 'The service fee is now 9%, and delivery is still 8%.',
                    },
                  },
                ],
              },
              {
                id: 'tests',
                kind: 'names',
                ask: {
                  es: '¿Qué archivos de prueba tiene el programa? Samuel va a ejecutarlos.',
                  en: 'Which test files does the program have? Samuel is going to run them.',
                },
                pattern: '**/*.test.ts',
              },
            ],
            limit: 550,
            finding: {
              es: 'Grep dijo dónde estaba cada cosa, Glob encontró archivos por su nombre y Claude abrió solo el que iba a cambiar.',
              en: 'Grep said where each thing was, Glob found files by name, and Claude opened only the one it was going to change.',
            },
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Abrir los doce archivos agrega unos 2,200 tokens. Buscar primero y abrir solo `amounts.ts`, el archivo del cambio, cuesta unos 400. Un proyecto de verdad puede tener miles de archivos, y a veces no caben todos en una sesión. Por eso Claude Code guarda referencias ligeras, como las rutas, y carga el contenido cuando lo necesita.[^eng-context-engineering]',
            en: 'Opening all twelve files adds about 2,200 tokens. Searching first and opening only `amounts.ts`, the file with the change, costs about 400. A real project can have thousands of files, and sometimes they don’t all fit in one session. That is why Claude Code keeps light references, such as paths, and loads the content when it needs it.[^eng-context-engineering]',
          },
        },
      ],
    },
    {
      id: 'inside-or-name',
      title: {
        es: 'Grep busca dentro de los archivos y Glob, por su nombre',
        en: 'Grep looks inside files, and Glob looks at their names',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El primer paso preguntaba en qué archivo está `serviceFee`. Glob no encontró nada, porque ningún archivo se llama así. [[glob-tool|Glob]] compara un patrón con la ruta de cada archivo, y [[grep-tool|Grep]] busca el suyo en lo que los archivos tienen dentro.[^cc-tools-reference] El campo se llama `pattern` en las dos llamadas, y en cada una se compara con algo distinto:',
            en: 'The first step asked which file has `serviceFee`. Glob found nothing, because no file has that name. [[glob-tool|Glob]] compares a pattern with each file’s path, and [[grep-tool|Grep]] looks for its pattern in what the files contain.[^cc-tools-reference] The field is called `pattern` in both calls, and in each one it is compared with something different:',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Dos llamadas de Claude, una a cada herramienta',
            en: 'Two calls from Claude, one to each tool',
          },
          code: {
            es: `// Se compara con cada ruta
{
  "name": "Glob",
  "input": { "pattern": "**/*.test.ts" }
}

// Se busca dentro de los archivos
{
  "name": "Grep",
  "input": {
    "pattern": "serviceFee",
    "output_mode": "content"
  }
}`,
            en: `// Compared with each path
{
  "name": "Glob",
  "input": { "pattern": "**/*.test.ts" }
}

// Looked for inside the files
{
  "name": "Grep",
  "input": {
    "pattern": "serviceFee",
    "output_mode": "content"
  }
}`,
          },
          highlight: [4, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'En un patrón de Glob, `**/` quiere decir «en cualquier carpeta» y `*` ocupa el lugar de cualquier parte de un nombre. Sin `**/`, el patrón `*.test.ts` mira solo la carpeta actual.[^cc-tools-reference] El patrón de Grep es una expresión regular (regular expression), que admite signos especiales: `fee|cost` encuentra cualquiera de las dos palabras. Grep devuelve solo las rutas de los archivos, salvo que `output_mode` pida `content`, que añade las líneas encontradas.[^cc-tools-reference]',
            en: 'In a Glob pattern, `**/` means “in any folder” and `*` stands for any part of a name. Without `**/`, the pattern `*.test.ts` looks only in the current folder.[^cc-tools-reference] Grep’s pattern is a regular expression (expresión regular), which takes special characters: `fee|cost` finds either word. Grep returns only the files’ paths, unless `output_mode` asks for `content`, which adds the matching lines.[^cc-tools-reference]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Elija por lo que ya sabe. Si conoce un texto que está dentro, como el nombre de una función, una importación o un mensaje de error, use Grep. Si conoce el nombre, la extensión o la carpeta, use Glob. La guía del examen nombra seis herramientas:[^ccar-f-guide]',
            en: 'Choose by what you already know. If you know something written inside, such as the name of a function, an import or an error message, use Grep. If you know the name, the extension or the folder, use Glob. The exam guide names six tools:[^ccar-f-guide]',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Qué herramienta corresponde a cada tarea',
            en: 'Which tool goes with each task',
          },
          columns: [
            { es: 'Lo que hay que hacer', en: 'What has to be done' },
            { es: 'Herramienta', en: 'Tool' },
            { es: 'En el programa de Samuel', en: 'In Samuel’s program' },
          ],
          rows: [
            [
              {
                es: 'Encontrar un texto dentro de los archivos',
                en: 'Find text inside files',
              },
              { es: 'Grep', en: 'Grep' },
              {
                es: 'Quién llama a `serviceFee`',
                en: 'Who calls `serviceFee`',
              },
            ],
            [
              {
                es: 'Encontrar archivos por su nombre o su ruta',
                en: 'Find files by their name or path',
              },
              { es: 'Glob', en: 'Glob' },
              {
                es: 'Todas las pruebas: `**/*.test.ts`',
                en: 'All the tests: `**/*.test.ts`',
              },
            ],
            [
              {
                es: 'Ver el contenido de un archivo',
                en: 'See what a file contains',
              },
              { es: 'Read', en: 'Read' },
              {
                es: 'Abrir `amounts.ts` antes de cambiarlo',
                en: 'Open `amounts.ts` before changing it',
              },
            ],
            [
              {
                es: 'Cambiar una parte de un archivo',
                en: 'Change part of a file',
              },
              { es: 'Edit', en: 'Edit' },
              { es: 'Pasar de 0.08 a 0.09', en: 'Go from 0.08 to 0.09' },
            ],
            [
              {
                es: 'Crear un archivo o reemplazarlo entero',
                en: 'Create a file or replace all of it',
              },
              { es: 'Write', en: 'Write' },
              {
                es: 'Una prueba que no existía',
                en: 'A test that didn’t exist',
              },
            ],
            [
              { es: 'Ejecutar un comando', en: 'Run a command' },
              { es: 'Bash', en: 'Bash' },
              { es: 'Las pruebas del programa', en: 'The program’s tests' },
            ],
          ],
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En su computadora puede ver `grep` y `find`',
            en: 'On your computer you may see `grep` and `find`',
          },
          body: {
            es: 'En el examen, Grep es para el contenido y Glob, para las rutas.[^ccar-f-guide] En macOS, Linux y WSL (Linux dentro de Windows), Claude Code ya no incluye estas dos herramientas en una sesión normal. Busca con los comandos `grep` y `find` por medio de Bash.[^cc-tools-reference] La pregunta sigue siendo la misma: ¿busca dentro de los archivos o por su nombre?',
            en: 'On the exam, Grep is for content and Glob is for paths.[^ccar-f-guide] On macOS, Linux and WSL (Linux inside Windows), Claude Code no longer includes these two tools in an ordinary session. It searches with the `grep` and `find` commands through Bash.[^cc-tools-reference] The question is still the same: are you looking inside the files or at their names?',
          },
        },
      ],
    },
    {
      id: 'follow-the-code',
      title: {
        es: 'Siga el código paso a paso, porque un nombre puede cambiar',
        en: 'Follow the code step by step, because a name can change',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'Samuel ya sabía cómo se llama la función. Cuando usted no lo sepa, busque algo que sí conoce: un mensaje de error, una dirección de la API o una palabra de la pantalla. El archivo donde aparece es un [[entry-point|punto de entrada]] (entry point). La guía del examen recomienda encontrarlo con Grep y después seguir las importaciones con Read, en lugar de leer todos los archivos al principio.[^ccar-f-guide]',
            en: 'Samuel already knew what the function is called. When you don’t, search for something you do know: an error message, an API address or a word on the screen. The file where it appears is an [[entry-point|entry point]] (punto de entrada). The exam guide recommends finding it with Grep and then following the imports with Read, rather than reading all the files at the start.[^ccar-f-guide]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Supongamos que Samuel solo tiene el recibo de un comprador. Ahí dice «Service», y con esa palabra se llega al cargo en tres pasos:',
            en: 'Suppose all Samuel has is a buyer’s receipt. It says “Service”, and that word leads to the fee in three steps:',
          },
        },
        {
          kind: 'list',
          ordered: true,
          items: [
            {
              es: 'Grep busca `Service` y encuentra `src/emails/receipt.ts`, que escribe el recibo.',
              en: 'Grep looks for `Service` and finds `src/emails/receipt.ts`, which writes the receipt.',
            },
            {
              es: 'Read lo abre. El monto viene de una función, `bookingFee`, que ese archivo importa de `src/pricing`.',
              en: 'Read opens it. The amount comes from a function, `bookingFee`, which that file imports from `src/pricing`.',
            },
            {
              es: 'Read abre `src/pricing/index.ts`, y ahí la función cambia de nombre.',
              en: 'Read opens `src/pricing/index.ts`, and there the function changes its name.',
            },
          ],
        },
        {
          kind: 'text',
          body: {
            es: '`src/pricing/index.ts` no calcula nada. Reúne funciones de otros archivos y las vuelve a exportar. La guía del examen lo llama [[wrapper-module|módulo envoltorio]] (wrapper module). En la primera línea, la palabra `as` le da a `serviceFee` el nombre con que se exporta:',
            en: '`src/pricing/index.ts` doesn’t calculate anything. It gathers functions from other files and exports them again. The exam guide calls it a [[wrapper-module|wrapper module]] (módulo envoltorio). In the first line, the word `as` gives `serviceFee` the name it is exported under:',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'src/pricing/index.ts, el archivo completo',
            en: 'src/pricing/index.ts, the whole file',
          },
          code: {
            es: `export { serviceFee as bookingFee, deliveryFee } from './amounts'
export { perSeat, subtotal } from './amounts'
export { applyCoupon, findCoupon } from './coupons'
export type { Coupon } from './coupons'`,
            en: `export { serviceFee as bookingFee, deliveryFee } from './amounts'
export { perSeat, subtotal } from './amounts'
export { applyCoupon, findCoupon } from './coupons'
export type { Coupon } from './coupons'`,
          },
          highlight: [1],
        },
        {
          kind: 'text',
          body: {
            es: 'Los archivos que importan la función desde `src/pricing` escriben `bookingFee`, y en ellos no aparece la palabra `serviceFee`. Para encontrar todos los usos, la guía del examen da dos pasos: primero, identificar todos los nombres exportados; después, buscar cada uno en todo el código.[^ccar-f-guide] Con un solo nombre, el resultado parece completo y no lo está:',
            en: 'The files that import the function from `src/pricing` write `bookingFee`, and the word `serviceFee` doesn’t appear in them. To find every use, the exam guide gives two steps: first identify all the exported names, then search for each one across the code.[^ccar-f-guide] With a single name, the result looks complete and isn’t:',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'Los cuatro archivos que llaman a la función',
            en: 'The four files that call the function',
          },
          columns: [
            { es: 'Grep busca', en: 'Grep looks for' },
            { es: 'Archivos con llamadas', en: 'Files with calls' },
          ],
          rows: [
            [
              { es: '`serviceFee`', en: '`serviceFee`' },
              { es: '`refunds.ts`', en: '`refunds.ts`' },
            ],
            [
              { es: '`bookingFee`', en: '`bookingFee`' },
              {
                es: '`receipt.ts`, `cart.ts` y `groups.ts`',
                en: '`receipt.ts`, `cart.ts` and `groups.ts`',
              },
            ],
          ],
        },
        {
          kind: 'check',
          question: {
            id: 'check-exported-again',
            type: 'single',
            objective: 'trace-names',
            prompt: {
              es: "En una academia de ajedrez, Claude debe listar las pantallas que usan `formatRating`. Grep encuentra ese nombre en dos archivos: el que define la función y `ui/index.ts`, con la línea `export { formatRating as showRating } from './format'`. No aparece ninguna pantalla. ¿Qué conviene hacer?",
              en: "At a chess school, Claude has to list the screens that use `formatRating`. Grep finds that name in two files: the one that defines the function and `ui/index.ts`, with the line `export { formatRating as showRating } from './format'`. No screen shows up. What should it do?",
            },
            options: [
              {
                id: 'search-new-name',
                text: {
                  es: 'Buscar `showRating` con Grep en todo el proyecto.',
                  en: 'Search for `showRating` with Grep across the project.',
                },
                correct: true,
                why: {
                  es: 'Las pantallas que importan desde `ui` escriben `showRating`, así que la primera búsqueda no podía mostrarlas. Si entre los resultados nuevos hay otra exportación con un tercer nombre, también hay que buscarlo.',
                  en: 'Screens that import from `ui` write `showRating`, so the first search couldn’t show them. If the new results include another export with a third name, that one has to be searched for too.',
                },
              },
              {
                id: 'report-none',
                text: {
                  es: 'Responder que ninguna pantalla usa esa función.',
                  en: 'Answer that no screen uses that function.',
                },
                correct: false,
                why: {
                  es: 'La línea de `ui/index.ts` dice que la función se exporta con otro nombre, y ese nombre nadie lo ha buscado. Si alguien borra la función por esta respuesta, fallarán las pantallas que la usan.',
                  en: 'The line in `ui/index.ts` says that the function is exported under another name, and nobody has searched for that name. If someone deletes the function because of this answer, the screens that use it will fail.',
                },
              },
              {
                id: 'glob-old-name',
                text: {
                  es: 'Buscar `**/*formatRating*` con Glob en todo el proyecto.',
                  en: 'Search for `**/*formatRating*` with Glob across the project.',
                },
                correct: false,
                why: {
                  es: 'Glob compara rutas, y una pantalla que llama a la función no tiene por qué llevar ese nombre en la suya. Como mucho encontraría un archivo llamado `formatRating.ts`.',
                  en: 'Glob compares paths, and a screen that calls the function has no reason to carry that name in its own. At most it would find a file called `formatRating.ts`.',
                },
              },
              {
                id: 'read-ui-folder',
                text: {
                  es: 'Abrir con Read todos los archivos que hay en la carpeta `ui`.',
                  en: 'Open every file in the `ui` folder with Read.',
                },
                correct: false,
                why: {
                  es: 'Esa carpeta exporta la función, y las pantallas que la usan pueden estar en cualquier otra. Abrirla entera ocupa contexto y deja la pregunta sin responder.',
                  en: 'That folder exports the function, and the screens that use it can be in any other. Opening all of it takes up context and leaves the question unanswered.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'edit-needs-one-match',
      title: {
        es: 'Edit necesita un texto que aparezca una sola vez',
        en: 'Edit needs text that appears exactly once',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'En `amounts.ts`, la línea `const rate = 0.08` está dos veces: en el cargo por servicio y en el costo de envío. Edit recibe el texto que hay que quitar (`old_string`) y el que va en su lugar (`new_string`). Si el primero no está en el archivo tal cual, con los mismos espacios, la llamada falla. También falla si está más de una vez.[^cc-tools-reference]',
            en: 'In `amounts.ts`, the line `const rate = 0.08` is there twice: in the service fee and in the delivery cost. Edit takes the text to remove (`old_string`) and the text that goes in its place (`new_string`). If the first one isn’t in the file exactly as written, with the same spaces, the call fails. It also fails if it is there more than once.[^cc-tools-reference]',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'El error deja el archivo como estaba, y la primera salida es dar más contexto. La segunda llamada de este ejemplo añade el final de la línea de arriba. En el costo de envío, esa línea es distinta, así que el texto completo aparece una sola vez. (`\\n` es el salto de línea.)',
            en: 'The error leaves the file as it was, and the first way out is to give more context. The second call in this example adds the end of the line above. In the delivery cost that line is different, so the full text appears only once. (`\\n` is the line break.)',
          },
        },
        {
          kind: 'code',
          caption: {
            es: 'Lo que recibe Edit en cada intento',
            en: 'What Edit receives on each try',
          },
          code: {
            es: `// Falla: está dos veces
{
  "file_path": "/tickets/src/pricing/amounts.ts",
  "old_string": "  const rate = 0.08",
  "new_string": "  const rate = 0.09"
}

// Funciona: está una sola vez
{
  "file_path": "/tickets/src/pricing/amounts.ts",
  "old_string": "seats: number) {\\n  const rate = 0.08",
  "new_string": "seats: number) {\\n  const rate = 0.09"
}`,
            en: `// Fails: it is there twice
{
  "file_path": "/tickets/src/pricing/amounts.ts",
  "old_string": "  const rate = 0.08",
  "new_string": "  const rate = 0.09"
}

// Works: it is there once
{
  "file_path": "/tickets/src/pricing/amounts.ts",
  "old_string": "seats: number) {\\n  const rate = 0.08",
  "new_string": "seats: number) {\\n  const rate = 0.09"
}`,
          },
          highlight: [4, 11],
        },
        {
          kind: 'text',
          body: {
            es: 'Edit también acepta `replace_all: true`, que cambia todas las apariciones del texto.[^cc-tools-reference] Sirve para cambiar el nombre de una variable en todo un archivo. Esta mañana, Claude lo usó para quitarse el error de encima, y así subió el envío.',
            en: 'Edit also accepts `replace_all: true`, which changes every occurrence of the text.[^cc-tools-reference] It is good for renaming a variable throughout a file. This morning Claude used it to get past the error, and that is how the delivery cost went up.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'A veces ningún texto señala un solo lugar, por ejemplo cuando un archivo repite el mismo bloque para cada sala. En palabras de la guía del examen, falta un [[anchor-text|texto único]] (unique anchor text). En ese caso, Claude lee el archivo entero con Read y lo guarda entero con Write, con el cambio en su sitio.[^ccar-f-guide] Es más arriesgado, porque Write reemplaza todo el contenido y cada línea se vuelve a escribir. Si el texto es único, Claude usa Edit para cambiar solo una parte.[^cc-tools-reference]',
            en: 'Sometimes no text points to a single place, for example when a file repeats the same block for each room. In the exam guide’s words, there is no [[anchor-text|unique anchor text]] (texto único). In that case, Claude loads the whole file with Read and saves the whole file with Write, with the change in place.[^ccar-f-guide] It is riskier, because Write replaces all the content and every line gets written again. If the text is unique, Claude uses Edit to change just one part.[^cc-tools-reference]',
          },
        },
        {
          kind: 'callout',
          tone: 'exam',
          title: {
            es: 'En el examen, la alternativa a Edit es Read y Write',
            en: 'On the exam, the fallback for Edit is Read and Write',
          },
          body: {
            es: 'Si la pregunta solo dice que Edit falla porque el texto no es único, la respuesta de la guía es Read y después Write.[^ccar-f-guide] La documentación de hoy propone antes un texto más largo, o `replace_all` si todo debe cambiar.[^cc-tools-reference] Elija una de esas dos cuando la pregunta diga que las líneas vecinas distinguen el lugar, o que deben cambiar todas las apariciones.',
            en: 'If the question only says that Edit fails because the text isn’t unique, the guide’s answer is Read and then Write.[^ccar-f-guide] Today’s documentation first suggests a longer piece of text, or `replace_all` if everything should change.[^cc-tools-reference] Choose one of those two when the question says that the lines nearby tell the place apart, or that every occurrence has to change.',
          },
        },
        {
          kind: 'check',
          question: {
            id: 'check-two-tours',
            type: 'single',
            objective: 'fix-edit',
            prompt: {
              es: 'Un acuario guarda sus visitas guiadas en `tours.ts`. Claude debe subir de 20 a 25 el cupo de la visita a los tiburones. Llama a Edit con `capacity: 20` y recibe un error: ese texto está dos veces, porque la visita a los pingüinos tiene el mismo cupo. En cada visita, la línea anterior es su nombre. ¿Qué debe hacer?',
              en: 'An aquarium keeps its guided tours in `tours.ts`. Claude has to raise the capacity of the shark tour from 20 to 25. It calls Edit with `capacity: 20` and gets an error: that text is there twice, because the penguin tour has the same capacity. In each tour, the line above is its name. What should it do?',
            },
            options: [
              {
                id: 'two-lines',
                text: {
                  es: 'Repetir Edit con dos líneas: el nombre de la visita y su cupo.',
                  en: 'Repeat Edit with two lines: the tour’s name and its capacity.',
                },
                correct: true,
                why: {
                  es: 'El nombre solo está en una visita, así que las dos líneas juntas aparecen una vez. Edit cambia ese lugar y deja intacto el resto del archivo.',
                  en: 'The name is in only one tour, so the two lines together appear once. Edit changes that place and leaves the rest of the file alone.',
                },
              },
              {
                id: 'replace-all',
                text: {
                  es: 'Repetir Edit con el mismo texto y con `replace_all: true`.',
                  en: 'Repeat Edit with the same text and with `replace_all: true`.',
                },
                correct: false,
                why: {
                  es: 'Cambiarían los dos cupos, y el de los pingüinos debe seguir en 20. El error desaparecería y el archivo quedaría mal.',
                  en: 'Both capacities would change, and the penguin one has to stay at 20. The error would go away and the file would be wrong.',
                },
              },
              {
                id: 'only-first',
                text: {
                  es: 'Repetir Edit igual y pedirle que cambie solo la primera aparición.',
                  en: 'Repeat the same Edit and ask it to change only the first occurrence.',
                },
                correct: false,
                why: {
                  es: 'Edit recibe un texto viejo y uno nuevo, sin un campo para decir cuál de las copias cambiar. La misma llamada daría el mismo error.',
                  en: 'Edit takes an old text and a new one, with no field to say which copy to change. The same call would give the same error.',
                },
              },
              {
                id: 'write-one-tour',
                text: {
                  es: 'Guardar `tours.ts` con Write, solo con el bloque corregido.',
                  en: 'Save `tours.ts` with Write, containing only the corrected block.',
                },
                correct: false,
                why: {
                  es: 'Write reemplaza el archivo completo, y las demás visitas se perderían. Para usarlo hay que leer antes el archivo y guardarlo entero, y eso conviene cuando ningún texto señala el lugar.',
                  en: 'Write replaces the whole file, and the other tours would be lost. Using it means reading the file first and saving all of it, and that fits when no text points to the place.',
                },
              },
            ],
          },
        },
      ],
    },
    {
      id: 'run-and-create',
      title: {
        es: 'Bash ejecuta las pruebas y Write crea la que falta',
        en: 'Bash runs the tests, and Write creates the missing one',
      },
      blocks: [
        {
          kind: 'text',
          body: {
            es: 'El cargo ya está en 9% y el envío sigue en 8%. Claude ejecuta las pruebas con Bash, la herramienta para los comandos, como los de Git o el que compila el programa. Fallan tres, en `cart.test.ts` y `refunds.test.ts`. Esperaban totales de 108 y 98, calculados con el cargo viejo, y ahora reciben 109 y 99. Samuel comprueba las cuentas, y Claude corrige esos números con Edit.',
            en: 'The fee is now 9% and delivery is still 8%. Claude runs the tests with Bash, the tool for commands, such as Git’s or the one that builds the program. Three fail, in `cart.test.ts` and `refunds.test.ts`. They expected totals of 108 and 98, worked out with the old fee, and now they get 109 and 99. Samuel checks the math, and Claude corrects those numbers with Edit.',
          },
        },
        {
          kind: 'text',
          body: {
            es: 'Samuel compara las pruebas con la lista de los cuatro archivos que llaman a la función. `groups.ts`, que calcula el precio para grupos, y `receipt.ts`, que escribe el recibo, no tienen ninguna. Los dos aparecieron al buscar `bookingFee`. Claude crea `src/sales/groups.test.ts` con Write, que hace archivos nuevos o reemplaza enteros los que ya existen.[^cc-tools-reference] El recibo lo revisa Samuel, y esa tarde publica el cambio.',
            en: 'Samuel compares the tests with the list of the four files that call the function. `groups.ts`, which works out the price for groups, and `receipt.ts`, which writes the receipt, have none. Both turned up in the search for `bookingFee`. Claude creates `src/sales/groups.test.ts` with Write, which makes new files or replaces existing ones completely.[^cc-tools-reference] Samuel checks the receipt himself and publishes the change that afternoon.',
          },
        },
        {
          kind: 'table',
          caption: {
            es: 'De lo que se ve a lo que conviene hacer',
            en: 'From what you see to what to do',
          },
          columns: [
            { es: 'Lo que se ve', en: 'What you see' },
            { es: 'La causa', en: 'The cause' },
            { es: 'Qué conviene', en: 'What to do' },
          ],
          rows: [
            [
              {
                es: 'La sesión se llena antes del primer cambio',
                en: 'The session fills up before the first change',
              },
              {
                es: 'Claude abre todos los archivos',
                en: 'Claude opens every file',
              },
              {
                es: 'Grep para el punto de entrada y Read desde ahí',
                en: 'Grep for the entry point, then Read from there',
              },
            ],
            [
              {
                es: 'Usted pide las pruebas y recibe código que solo las menciona',
                en: 'You ask for the tests and get code that only mentions them',
              },
              {
                es: 'Claude usó Grep, que mira el contenido',
                en: 'Claude used Grep, which looks at the content',
              },
              {
                es: 'Glob con la extensión o la carpeta',
                en: 'Glob with the extension or the folder',
              },
            ],
            [
              {
                es: 'Después del cambio falla un archivo que no salió en la búsqueda',
                en: 'After the change, a file that wasn’t in the search results fails',
              },
              {
                es: 'La función se exporta con otro nombre',
                en: 'The function is exported under another name',
              },
              {
                es: 'Identificar los nombres exportados y buscar cada uno',
                en: 'Identify the exported names and search for each one',
              },
            ],
            [
              {
                es: 'Edit dice que el texto está varias veces',
                en: 'Edit says the text is there several times',
              },
              { es: 'El texto no es único', en: 'The text isn’t unique' },
              {
                es: 'Un texto más largo; si ninguno es único, Read y Write',
                en: 'A longer piece of text; if none is unique, Read and Write',
              },
            ],
            [
              {
                es: 'Cambian lugares que nadie pidió',
                en: 'Places nobody asked about change',
              },
              {
                es: '`replace_all` en un texto que se repite',
                en: '`replace_all` on text that repeats',
              },
              {
                es: 'Edit con un texto que señale un solo lugar',
                en: 'Edit with text that points to a single place',
              },
            ],
          ],
        },
      ],
    },
  ],
  takeaways: [
    {
      es: 'Grep busca un texto dentro de los archivos. Glob busca archivos por su nombre o su ruta.',
      en: 'Grep finds text inside files. Glob finds files by their name or path.',
    },
    {
      es: 'Para entender un programa, encuentre un punto de entrada con Grep y siga las importaciones con Read. No abra todos los archivos al principio.',
      en: 'To understand a program, find an entry point with Grep and follow the imports with Read. Don’t open all the files at the start.',
    },
    {
      es: 'Un módulo envoltorio puede exportar una función con otro nombre. Identifique todos los nombres exportados y busque cada uno.',
      en: 'A wrapper module can export a function under another name. Identify all the exported names and search for each one.',
    },
    {
      es: 'Edit necesita un texto que aparezca una sola vez. Si aparece más, añada las líneas vecinas.',
      en: 'Edit needs text that appears exactly once. If it appears more often, add the lines around it.',
    },
    {
      es: 'Si Edit no encuentra un texto único, la alternativa de la guía del examen es leer el archivo entero con Read y guardarlo entero con Write.',
      en: 'If Edit can’t find unique text, the exam guide’s fallback is to load the whole file with Read and save the whole file with Write.',
    },
    {
      es: '`replace_all` cambia todas las apariciones, también las que nadie pidió cambiar.',
      en: '`replace_all` changes every occurrence, including the ones nobody asked to change.',
    },
  ],
  terms: [
    {
      id: 'context-window',
      term: { es: 'ventana de contexto', en: 'context window' },
      definition: {
        es: 'Espacio limitado donde caben las instrucciones, la conversación, los archivos leídos y las respuestas de las herramientas.',
        en: 'The limited space that holds the instructions, the conversation, the files that were read and what the tools returned.',
      },
    },
    {
      id: 'built-in-tools',
      term: { es: 'herramientas integradas', en: 'built-in tools' },
      definition: {
        es: 'Las que Claude Code trae sin instalar nada. La guía del examen nombra seis: Read, Write, Edit, Bash, Grep y Glob.',
        en: 'The ones Claude Code comes with, with nothing to install. The exam guide names six: Read, Write, Edit, Bash, Grep and Glob.',
      },
    },
    {
      id: 'grep-tool',
      term: {
        es: 'búsqueda en el contenido (Grep)',
        en: 'content search (Grep)',
      },
      definition: {
        es: 'Encuentra un texto dentro de los archivos, como el nombre de una función, una importación o un mensaje de error.',
        en: 'Finds text inside files, such as the name of a function, an import or an error message.',
      },
    },
    {
      id: 'glob-tool',
      term: { es: 'búsqueda por ruta (Glob)', en: 'path matching (Glob)' },
      definition: {
        es: 'Encuentra archivos cuyo nombre o ruta coincide con un patrón, como `**/*.test.ts`, sin mirar lo que tienen dentro.',
        en: 'Finds files whose name or path matches a pattern, such as `**/*.test.ts`, without looking at what they contain.',
      },
    },
    {
      id: 'entry-point',
      term: { es: 'punto de entrada', en: 'entry point' },
      definition: {
        es: 'Archivo por el que se empieza a leer un programa, porque contiene algo que usted ya conoce: un mensaje, una dirección de la API o una función.',
        en: 'The file where you start reading a program, because it contains something you already know: a message, an API address or a function.',
      },
    },
    {
      id: 'wrapper-module',
      term: { es: 'módulo envoltorio', en: 'wrapper module' },
      definition: {
        es: 'Archivo que reúne funciones de otros y las vuelve a exportar, a veces con otro nombre.',
        en: 'A file that gathers functions from others and exports them again, sometimes under another name.',
      },
    },
    {
      id: 'anchor-text',
      term: { es: 'texto que ubica el cambio', en: 'anchor text' },
      definition: {
        es: 'El texto que Edit busca para saber dónde cambiar algo. Debe ser único en el archivo. En inglés, la guía del examen dice «unique anchor text».',
        en: 'The text Edit looks for to know where to change something. It has to be unique in the file. The exam guide says “unique anchor text.”',
      },
    },
  ],
  practice: [
    {
      id: 'practice-appointment-warning',
      type: 'single',
      objective: 'choose-tool',
      prompt: {
        es: 'Los pacientes de un consultorio dental ven a veces el aviso «No pudimos guardar su cita». El proyecto tiene 600 archivos y nadie recuerda cuál lo muestra. ¿Con qué debe empezar Claude?',
        en: 'A dental office’s patients sometimes see the message “We couldn’t save your appointment.” The project has 600 files, and nobody remembers which one shows it. What should Claude start with?',
      },
      hint: {
        es: 'Piense dónde está escrito ese aviso: en el nombre de un archivo o dentro de uno.',
        en: 'Think about where that message is written: in the name of a file or inside one.',
      },
      options: [
        {
          id: 'grep-message',
          text: {
            es: 'Grep, con el texto del aviso',
            en: 'Grep, with the text of the message',
          },
          correct: true,
          why: {
            es: 'El aviso está escrito dentro de algún archivo, y Grep busca en el contenido. Responde con las rutas donde aparece, sin cargar los 600 archivos.',
            en: 'The message is written inside some file, and Grep searches the content. It answers with the paths where the text appears, without loading the 600 files.',
          },
        },
        {
          id: 'glob-appointment',
          text: {
            es: 'Glob, con el patrón `**/*appointment*`',
            en: 'Glob, with the pattern `**/*appointment*`',
          },
          correct: false,
          why: {
            es: 'Glob mira nombres y rutas. Daría los archivos que llevan esa palabra en el nombre, y el aviso puede estar en otro, como `errors.ts`.',
            en: 'Glob looks at names and paths. It would give the files with that word in their name, and the message may be in another one, such as `errors.ts`.',
          },
        },
        {
          id: 'read-folder',
          text: {
            es: 'Read, con la carpeta de las citas',
            en: 'Read, with the appointments folder',
          },
          correct: false,
          why: {
            es: 'Read abre archivos y no muestra la lista de una carpeta.[^cc-tools-reference] Además, primero hay que saber en qué archivo está el aviso.',
            en: 'Read opens files and doesn’t list a folder.[^cc-tools-reference] Besides, you first need to know which file has the message.',
          },
        },
        {
          id: 'bash-tests',
          text: {
            es: 'Bash, para ejecutar las pruebas de las citas',
            en: 'Bash, to run the tests for appointments',
          },
          correct: false,
          why: {
            es: 'Las pruebas dicen si algo falla, y la pregunta es dónde está escrito un texto. Como el aviso sale solo a veces, también podrían pasar todas.',
            en: 'Tests say whether something fails, and the question is where a message is written. Since the message only shows up sometimes, they could all pass too.',
          },
        },
      ],
    },
    {
      id: 'practice-one-for-glob',
      type: 'single',
      objective: 'choose-tool',
      prompt: {
        es: 'En un planetario, el equipo del sitio web tiene cuatro preguntas sobre su código. ¿Cuál se responde con Glob?',
        en: 'At a planetarium, the website team has four questions about its code. Which one does Glob answer?',
      },
      hint: {
        es: 'Glob conoce la ruta de cada archivo y nada de lo que hay dentro.',
        en: 'Glob knows the path of each file and nothing about what is inside.',
      },
      options: [
        {
          id: 'style-files',
          text: {
            es: 'Qué archivos de estilos hay, si todos terminan en `.css`',
            en: 'Which style files there are, if they all end in `.css`',
          },
          correct: true,
          why: {
            es: 'La extensión es parte del nombre, y un patrón como `**/*.css` la encuentra en cualquier carpeta. Glob no tiene que abrir ningún archivo.',
            en: 'The extension is part of the name, and a pattern such as `**/*.css` finds it in any folder. Glob doesn’t have to open any file.',
          },
        },
        {
          id: 'importers',
          text: {
            es: 'Qué archivos importan la biblioteca que dibuja el mapa del cielo',
            en: 'Which files import the library that draws the map of the sky',
          },
          correct: false,
          why: {
            es: 'Una importación es una línea de código dentro de un archivo. La encuentra Grep, con el nombre de la biblioteca.',
            en: 'An import is a line of code inside a file. Grep finds it, with the name of the library.',
          },
        },
        {
          id: 'sold-out',
          text: {
            es: 'En qué archivo está escrito el aviso «No quedan lugares»',
            en: 'Which file has the message “No seats left” written in it',
          },
          correct: false,
          why: {
            es: 'El aviso es parte del contenido, así que le toca a Grep. Glob solo serviría si el archivo se llamara como el aviso.',
            en: 'The message is part of the content, so this is a job for Grep. Glob would help only if the file were named after the message.',
          },
        },
        {
          id: 'sunset-return',
          text: {
            es: 'Qué devuelve la función que calcula la hora del atardecer',
            en: 'What the function that works out the time of sunset returns',
          },
          correct: false,
          why: {
            es: 'Para saberlo hay que ver su código. Grep encuentra el archivo que la define, y Read lo abre.',
            en: 'To know that, you have to see its code. Grep finds the file that defines it, and Read opens it.',
          },
        },
      ],
    },
    {
      id: 'practice-delivery-estimate',
      type: 'single',
      objective: 'explore-from-entry',
      prompt: {
        es: 'Una cadena de heladerías quiere saber cómo calcula su programa el tiempo de entrega. Grep encontró la dirección `/orders` en `routes/orders.ts`. Claude abrió ese archivo y vio que importa `estimateTime` de `delivery/estimate.ts`. ¿Qué debe hacer ahora?',
        en: 'An ice cream chain wants to know how its program works out the delivery time. Grep found the address `/orders` in `routes/orders.ts`. Claude opened that file and saw that it imports `estimateTime` from `delivery/estimate.ts`. What should it do now?',
      },
      hint: {
        es: 'Fíjese en lo que ya dice la línea de la importación.',
        en: 'Look at what the import line already tells you.',
      },
      options: [
        {
          id: 'follow-import',
          text: {
            es: 'Abrir `delivery/estimate.ts` y, si el cálculo depende de otro archivo, seguir a ese',
            en: 'Open `delivery/estimate.ts` and, if the calculation depends on another file, go on to that one',
          },
          correct: true,
          why: {
            es: 'La importación dice dónde está el cálculo. Al seguirla, entra en el contexto solo el camino que va de la dirección a la respuesta.',
            en: 'The import says where the calculation is. Following it brings into the context only the path that goes from the address to the answer.',
          },
        },
        {
          id: 'whole-folders',
          text: {
            es: 'Abrir todos los archivos de `routes` y de `delivery`, para responder con el contexto completo',
            en: 'Open every file in `routes` and in `delivery`, to answer with the full context',
          },
          correct: false,
          why: {
            es: 'Casi todos tratan de otras cosas y ocuparían el contexto. Si alguno hace falta, lo dirá una importación de `estimate.ts`.',
            en: 'Most of them are about other things and would take up the context. If one is needed, an import in `estimate.ts` will say so.',
          },
        },
        {
          id: 'grep-time',
          text: {
            es: 'Buscar `time` con Grep en todo el proyecto y abrir cada archivo que aparezca en la lista',
            en: 'Search for `time` with Grep across the project and open each file that comes up',
          },
          correct: false,
          why: {
            es: 'Esa palabra está en horarios, fechas y esperas de todo el código. Claude ya tiene la ruta exacta, así que la búsqueda solo agrega ruido.',
            en: 'That word is in schedules, dates and waits all over the code. Claude already has the exact path, so the search only adds noise.',
          },
        },
        {
          id: 'stop-at-route',
          text: {
            es: 'Explicar el cálculo con lo que hay en `routes/orders.ts`, que recibe todos los pedidos',
            en: 'Explain the calculation from what is in `routes/orders.ts`, which receives all the orders',
          },
          correct: false,
          why: {
            es: 'Ese archivo importa la función y no muestra cómo calcula. Si Claude responde sin abrir `delivery/estimate.ts`, tiene que adivinar la fórmula.',
            en: 'That file imports the function and doesn’t show how it calculates. If Claude answers without opening `delivery/estimate.ts`, it has to guess the formula.',
          },
        },
      ],
    },
    {
      id: 'practice-old-notice',
      type: 'single',
      objective: 'trace-names',
      prompt: {
        es: 'Una guardería agregó la fecha a sus avisos a las familias. Claude buscó `sendNotice` con Grep y corrigió los tres archivos que la llamaban. Una semana después, la pantalla de alergias todavía envía avisos sin fecha. Esa pantalla importa la función desde `notices/index.ts`, un módulo envoltorio. ¿Qué explica mejor que la búsqueda no la mostrara?',
        en: 'A daycare added the date to its notices to families. Claude searched for `sendNotice` with Grep and corrected the three files that called it. A week later, the allergies screen still sends notices with no date. That screen imports the function from `notices/index.ts`, a wrapper module. What best explains why the search didn’t show it?',
      },
      hint: {
        es: 'Imagine qué palabra está escrita en la pantalla de alergias.',
        en: 'Picture which word is written in the allergies screen.',
      },
      options: [
        {
          id: 'other-name',
          text: {
            es: 'El módulo exporta la función con otro nombre, y la pantalla usa ese.',
            en: 'The module exports the function under another name, and the screen uses that one.',
          },
          correct: true,
          why: {
            es: 'Grep encuentra el texto que se le pide, y `sendNotice` no está escrito en esa pantalla. Faltó mirar con qué nombres la exporta el módulo y buscar cada uno.',
            en: 'Grep finds the text it is asked for, and `sendNotice` isn’t written in that screen. The missing step was to see which names the module exports it under, and search for each one.',
          },
        },
        {
          id: 'paths-only',
          text: {
            es: 'Grep devolvió solo las rutas, y Claude no llegó a ver las líneas con las llamadas.',
            en: 'Grep returned only the paths, and Claude never saw the lines with the calls.',
          },
          correct: false,
          why: {
            es: 'La lista de rutas incluye todos los archivos con ese texto. Ver también las líneas ayuda a entender un resultado, pero no añade archivos.',
            en: 'The list of paths includes every file with that text. Seeing the lines as well helps you understand a result, but it doesn’t add files.',
          },
        },
        {
          id: 'one-folder',
          text: {
            es: 'La búsqueda miró una sola carpeta, porque al patrón le faltaba `**/` al principio.',
            en: 'The search looked in a single folder, because the pattern had no `**/` at the start.',
          },
          correct: false,
          why: {
            es: '`**/` se usa en los patrones de Glob, que se comparan con rutas. Grep busca el nombre de la función dentro de los archivos de todas las carpetas.',
            en: '`**/` is used in Glob patterns, which are compared with paths. Grep looks for the function’s name inside the files of every folder.',
          },
        },
        {
          id: 'kept-list',
          text: {
            es: 'La pantalla se añadió al proyecto después, y Grep respondió con una lista guardada.',
            en: 'The screen was added to the project later, and Grep answered from a saved list.',
          },
          correct: false,
          why: {
            es: 'Grep lee los archivos en cada búsqueda y no guarda listas. Además, la pantalla no es nueva: «todavía» envía los avisos como antes.',
            en: 'Grep reads the files on every search and keeps no lists. The screen isn’t new either: it “still” sends notices the old way.',
          },
        },
      ],
    },
    {
      id: 'practice-text-from-chat',
      type: 'single',
      objective: 'fix-edit',
      prompt: {
        es: 'Una joyería pide cambiar el precio de un anillo. Claude llama a Edit con dos líneas que alguien pegó en el chat, y el error dice que ese texto no está en el archivo. Sin embargo, el anillo y su precio sí están ahí. ¿Qué conviene hacer?',
        en: 'A jewelry store asks for a ring’s price to be changed. Claude calls Edit with two lines that someone pasted in the chat, and the error says that text isn’t in the file. Yet the ring and its price are there. What should Claude do?',
      },
      hint: {
        es: 'Edit compara carácter por carácter, también los espacios.',
        en: 'Edit compares character by character, spaces included.',
      },
      options: [
        {
          id: 'read-and-copy',
          text: {
            es: 'Abrir el archivo con Read y copiar las dos líneas tal como están',
            en: 'Open the file with Read and copy the two lines exactly as they are',
          },
          correct: true,
          why: {
            es: 'Al pegar un texto en un chat pueden cambiar los espacios, y Edit necesita una copia exacta.[^cc-tools-reference] Con el archivo abierto, Claude puede copiar lo que de verdad está escrito.',
            en: 'Pasting text into a chat can change the spaces, and Edit needs an exact copy.[^cc-tools-reference] With the file open, Claude can copy what is really written there.',
          },
        },
        {
          id: 'more-chat-lines',
          text: {
            es: 'Añadir otras dos líneas del mismo mensaje, para dar más contexto',
            en: 'Add two more lines from the same message, to give more context',
          },
          correct: false,
          why: {
            es: 'Más contexto ayuda cuando el texto aparece varias veces. Aquí no aparece ninguna, y las otras líneas del chat pueden traer la misma diferencia.',
            en: 'More context helps when the text appears several times. Here it appears zero times, and the other lines from the chat may carry the same difference.',
          },
        },
        {
          id: 'replace-all-chat',
          text: {
            es: 'Repetir la llamada con `replace_all: true`, para cubrir todo el archivo',
            en: 'Repeat the call with `replace_all: true`, to cover the whole file',
          },
          correct: false,
          why: {
            es: 'Esa opción cambia todas las copias exactas del texto, y en el archivo no hay ninguna. La llamada fallaría otra vez.',
            en: 'That option changes every exact copy of the text, and the file has none. The call would fail again.',
          },
        },
        {
          id: 'price-line-only',
          text: {
            es: 'Repetir la llamada solo con la línea del precio que llegó en el chat',
            en: 'Repeat the call with only the price line that came in the chat',
          },
          correct: false,
          why: {
            es: 'Esa línea también viene del chat y puede traer la misma diferencia. Y aunque coincida, otro anillo puede tener el mismo precio, y entonces el texto no es único.',
            en: 'That line also comes from the chat and may carry the same difference. Even if it matches, another ring may have the same price, and then the text isn’t unique.',
          },
        },
      ],
    },
  ],
  quiz: [
    {
      id: 'quiz-bouquet-text',
      type: 'single',
      objective: 'choose-tool',
      prompt: {
        es: 'Los correos de una floristería dicen «Su ramo va en camino». La dueña quiere que digan «Su ramo ya salió» y que las pruebas del proyecto sigan pasando. Claude no sabe en qué archivo está la frase. ¿Qué secuencia conviene?',
        en: 'A flower shop’s emails say “Your bouquet is on its way.” The owner wants them to say “Your bouquet has left the shop,” and the project’s tests have to keep passing. Claude doesn’t know which file has the sentence. Which sequence fits best?',
      },
      options: [
        {
          id: 'grep-read-edit-bash',
          text: {
            es: 'Grep para la frase, Read para el archivo, Edit para el cambio y Bash para las pruebas',
            en: 'Grep for the sentence, Read for the file, Edit for the change and Bash for the tests',
          },
          correct: true,
          why: {
            es: 'La frase está dentro de un archivo, y Grep dice cuál. Read la muestra tal como está escrita, Edit cambia solo eso y Bash ejecuta las pruebas.',
            en: 'The sentence is inside a file, and Grep says which one. Read shows it exactly as written, Edit changes only that, and Bash runs the tests.',
          },
        },
        {
          id: 'glob-first',
          text: {
            es: 'Glob para la frase, Read para el archivo, Edit para el cambio y Bash para las pruebas',
            en: 'Glob for the sentence, Read for the file, Edit for the change and Bash for the tests',
          },
          correct: false,
          why: {
            es: 'Glob compara el patrón con nombres y rutas, y ningún archivo se llama como la frase. La secuencia se detiene en el primer paso, sin nada que abrir.',
            en: 'Glob compares the pattern with names and paths, and no file is named after the sentence. The sequence stops at the first step, with nothing to open.',
          },
        },
        {
          id: 'grep-to-check',
          text: {
            es: 'Grep para la frase, Read para el archivo, Edit para el cambio y Grep para comprobarlo',
            en: 'Grep for the sentence, Read for the file, Edit for the change and Grep to check it',
          },
          correct: false,
          why: {
            es: 'La segunda búsqueda confirma que la frase cambió. No dice si las pruebas pasan, y para saberlo hay que ejecutarlas con Bash.',
            en: 'The second search confirms that the sentence changed. It doesn’t say whether the tests pass, and finding out means running them with Bash.',
          },
        },
        {
          id: 'write-each-email',
          text: {
            es: 'Read para la carpeta de los correos, Write para cada correo y Bash para las pruebas',
            en: 'Read for the emails folder, Write for each email and Bash for the tests',
          },
          correct: false,
          why: {
            es: 'Read no abre carpetas,[^cc-tools-reference] y Write volvería a escribir correos enteros por una sola frase. Antes hay que saber qué archivo la tiene.',
            en: 'Read doesn’t open folders,[^cc-tools-reference] and Write would rewrite whole emails for one sentence. First you need to know which file has it.',
          },
        },
      ],
    },
    {
      id: 'quiz-campsite-specs',
      type: 'single',
      objective: 'choose-tool',
      prompt: {
        es: 'La app de un camping tiene pruebas en decenas de carpetas, y todas terminan en `.spec.ts`. Claude llama a Glob con el patrón `*.spec.ts` desde la carpeta principal y recibe un solo archivo, el que está en esa carpeta. ¿Qué debe cambiar para encontrarlas todas?',
        en: 'A campsite’s app has tests in dozens of folders, and they all end in `.spec.ts`. Claude calls Glob with the pattern `*.spec.ts` from the main folder and gets a single file, the one in that folder. What should it change to find them all?',
      },
      options: [
        {
          id: 'any-folder',
          text: {
            es: 'Llamar a Glob con el patrón `**/*.spec.ts`',
            en: 'Call Glob with the pattern `**/*.spec.ts`',
          },
          correct: true,
          why: {
            es: '`**/` hace que el patrón valga en cualquier carpeta. Sin él, `*.spec.ts` mira solo la carpeta actual.[^cc-tools-reference]',
            en: '`**/` makes the pattern hold in any folder. Without it, `*.spec.ts` looks only in the current folder.[^cc-tools-reference]',
          },
        },
        {
          id: 'grep-extension',
          text: {
            es: 'Llamar a Grep con el patrón `\\.spec\\.ts`',
            en: 'Call Grep with the pattern `\\.spec\\.ts`',
          },
          correct: false,
          why: {
            es: 'Grep buscaría esas letras dentro de los archivos. Una prueba rara vez escribe su propio nombre, así que faltarían casi todas.',
            en: 'Grep would look for those letters inside the files. A test seldom writes its own name, so most of them would be missing.',
          },
        },
        {
          id: 'any-extension',
          text: {
            es: 'Llamar a Glob con el patrón `*.spec.*`',
            en: 'Call Glob with the pattern `*.spec.*`',
          },
          correct: false,
          why: {
            es: 'Así acepta otras extensiones, pero sigue mirando una sola carpeta. Lo que falta es la parte del patrón que recorre las demás.',
            en: 'This accepts other extensions and still looks in a single folder. What is missing is the part of the pattern that goes through the others.',
          },
        },
        {
          id: 'read-folders',
          text: {
            es: 'Llamar a Read con la ruta de cada carpeta',
            en: 'Call Read with the path of each folder',
          },
          correct: false,
          why: {
            es: 'Read abre archivos y no muestra la lista de una carpeta.[^cc-tools-reference] También habría que conocer de antemano todas las carpetas.',
            en: 'Read opens files and doesn’t list a folder.[^cc-tools-reference] You would also have to know all the folders beforehand.',
          },
        },
      ],
    },
    {
      id: 'quiz-lost-comments',
      type: 'single',
      objective: 'fix-edit',
      prompt: {
        es: 'Una zapatería pide cambiar un número de teléfono en un archivo de 900 líneas, donde aparece una sola vez. Claude abre el archivo con Read y lo guarda con Write. El teléfono queda bien, pero en la revisión faltan doce líneas de comentarios en otra parte. ¿Qué conviene cambiar para la próxima vez?',
        en: 'A shoe store asks for a phone number to be changed in a 900-line file, where it appears only once. Claude opens the file with Read and saves it with Write. The number is right, but in the review twelve lines of comments are missing elsewhere. What should change next time?',
      },
      options: [
        {
          id: 'edit-number',
          text: {
            es: 'Cambiar solo el número con Edit, que deja intacto el resto del archivo',
            en: 'Change only the number with Edit, which leaves the rest of the file alone',
          },
          correct: true,
          why: {
            es: 'El número aparece una vez, así que Edit puede señalarlo sin más ayuda. Write reemplaza el archivo completo, y se pierde todo lo que Claude no vuelva a escribir igual.',
            en: 'The number appears once, so Edit can point to it with no extra help. Write replaces the whole file, and anything Claude doesn’t write again word for word is lost.',
          },
        },
        {
          id: 'read-twice',
          text: {
            es: 'Abrir el archivo dos veces con Read antes de guardarlo completo con Write',
            en: 'Open the file twice with Read before saving all of it with Write',
          },
          correct: false,
          why: {
            es: 'Claude seguiría escribiendo 900 líneas por un número. Leerlas otra vez gasta contexto y no impide que se pierda alguna.',
            en: 'Claude would still be writing 900 lines for one number. Reading them again uses context and doesn’t stop one from being lost.',
          },
        },
        {
          id: 'ask-to-keep',
          text: {
            es: 'Pedir en el prompt que, al usar Write, conserve cada comentario del archivo',
            en: 'Ask in the prompt that, when it uses Write, it keeps every comment in the file',
          },
          correct: false,
          why: {
            es: 'La causa sigue ahí: el archivo entero se vuelve a escribir. Write guarda el texto que recibe y no avisa de lo que falta, así que otra vez dependería de que Claude no olvide nada.',
            en: 'The cause is still there: the whole file gets written again. Write saves the text it receives and doesn’t warn about what is missing, so it would again depend on Claude forgetting nothing.',
          },
        },
        {
          id: 'restore-with-git',
          text: {
            es: 'Recuperar con Bash y Git las líneas que falten después de cada cambio',
            en: 'Use Bash and Git to bring back any missing lines after each change',
          },
          correct: false,
          why: {
            es: 'Repara el daño cuando alguien ya lo vio. Si la próxima vez falta una línea que nadie extraña, llegará así a producción.',
            en: 'It repairs the damage once someone has seen it. If next time a line goes missing and nobody notices, it will reach production that way.',
          },
        },
      ],
    },
    {
      id: 'quiz-karaoke-charges',
      type: 'single',
      objective: 'explore-from-entry',
      prompt: {
        es: 'Desde hace un año, un karaoke cobra dos veces algunas reservas. Su programa tiene 1,500 archivos, y quien lo escribió ya no está. Todos los cobros se hacen con una biblioteca externa, `card-terminal`. ¿Cuál es la mejor primera instrucción para Claude?',
        en: 'For a year, a karaoke bar has been charging some bookings twice. Its program has 1,500 files, and whoever wrote it has left. Every charge is made with an external library, `card-terminal`. What is the best first instruction for Claude?',
      },
      options: [
        {
          id: 'from-import',
          text: {
            es: 'Buscar qué archivos importan `card-terminal` y seguir el cobro desde ahí',
            en: 'Find which files import `card-terminal` and follow the charge from there',
          },
          correct: true,
          why: {
            es: 'Todos los cobros pasan por esa biblioteca, así que los archivos que la importan son puntos de entrada. Grep los encuentra, y Read sigue solo el camino del cobro.',
            en: 'Every charge goes through that library, so the files that import it are entry points. Grep finds them, and Read follows only the path of the charge.',
          },
        },
        {
          id: 'read-all-first',
          text: {
            es: 'Leer los 1,500 archivos y después explicar por qué hay cobros dobles',
            en: 'Read the 1,500 files and then explain why there are double charges',
          },
          correct: false,
          why: {
            es: 'Casi nada de lo leído tendría que ver con los cobros, y puede no caber en una sesión. Con el contexto lleno, Claude también recordaría peor los pocos archivos que hacen falta.',
            en: 'Hardly anything it read would be about the charges, and it may not fit in a session. With the context full, Claude would also recall the few files it needs less well.',
          },
        },
        {
          id: 'recent-files',
          text: {
            es: 'Leer los archivos que cambiaron en el último mes y buscar ahí el error',
            en: 'Read the files that changed in the last month and look for the error there',
          },
          correct: false,
          why: {
            es: 'El problema tiene un año, así que puede estar en un archivo que nadie ha tocado este mes. La biblioteca es una pista más directa, porque está escrita donde se cobra.',
            en: 'The problem is a year old, so it may be in a file nobody has touched this month. The library is a more direct clue, because its name is written where the charges are made.',
          },
        },
        {
          id: 'library-in-name',
          text: {
            es: 'Listar con Glob los archivos que llevan `card-terminal` en el nombre y leerlos',
            en: 'Use Glob to list the files with `card-terminal` in their name and read them',
          },
          correct: false,
          why: {
            es: 'Un archivo puede usar la biblioteca y llamarse de cualquier modo, como `payments.ts`. Glob compara nombres y rutas, así que la lista podría salir vacía.',
            en: 'A file can use the library and have any name, such as `payments.ts`. Glob compares names and paths, so the list could come back empty.',
          },
        },
      ],
    },
    {
      id: 'quiz-toy-store-tax',
      type: 'single',
      objective: 'explore-from-entry',
      prompt: {
        es: 'En una juguetería preguntan cómo calcula su programa el impuesto. Claude busca `addTax` con Grep y recibe catorce archivos: `tax.ts`, que define la función, once pantallas que la llaman y dos pruebas. ¿Qué conviene abrir primero?',
        en: 'A toy store asks how its program works out the tax. Claude searches for `addTax` with Grep and gets fourteen files: `tax.ts`, which defines the function, eleven screens that call it and two tests. What should it open first?',
      },
      options: [
        {
          id: 'definition',
          text: {
            es: '`tax.ts`, y después lo que ese archivo importe para el cálculo',
            en: '`tax.ts`, and then whatever that file imports for the calculation',
          },
          correct: true,
          why: {
            es: 'La función está definida ahí, así que ahí está la cuenta. Si el porcentaje viene de otro archivo, la importación dirá de cuál.',
            en: 'The function is defined there, so that is where the math is. If the rate comes from another file, the import will say which one.',
          },
        },
        {
          id: 'all-fourteen',
          text: {
            es: 'Los catorce archivos, para no dar una respuesta con información parcial',
            en: 'All fourteen files, so as not to answer with partial information',
          },
          correct: false,
          why: {
            es: 'Las pantallas llaman a la función y no dicen cómo calcula. Harían falta si la pregunta fuera dónde se cobra el impuesto.',
            en: 'The screens call the function and don’t say how it calculates. They would be needed if the question were where the tax is charged.',
          },
        },
        {
          id: 'screens',
          text: {
            es: 'Las once pantallas, porque ahí está el impuesto que ve el comprador',
            en: 'The eleven screens, because that is where buyers see the tax',
          },
          correct: false,
          why: {
            es: 'Muestran el resultado y no la cuenta. Claude abriría once archivos para llegar al mismo nombre que ya tenía: `addTax`.',
            en: 'They show the result and not the math. Claude would open eleven files to reach the same name it already had: `addTax`.',
          },
        },
        {
          id: 'tests',
          text: {
            es: 'Las dos pruebas, porque dicen qué resultados tiene que dar la función',
            en: 'The two tests, because they say what results the function has to give',
          },
          correct: false,
          why: {
            es: 'Una prueba da ejemplos de resultados, y unos ejemplos no siempre muestran la regla completa. El cálculo está escrito en `tax.ts`.',
            en: 'A test gives examples of results, and a few examples don’t always show the full rule. The calculation is written in `tax.ts`.',
          },
        },
      ],
    },
    {
      id: 'quiz-salon-dates',
      type: 'single',
      objective: 'trace-names',
      prompt: {
        es: 'Una cadena de peluquerías va a exigir un dato más en la función `parseDate`, y hay que corregir todas las llamadas. En su proyecto, varios módulos envoltorio vuelven a exportar funciones, a veces con otro nombre. ¿Qué plan encuentra todas las llamadas antes del cambio?',
        en: 'A chain of hair salons is going to require one more value in the function `parseDate`, and every call has to be corrected. In its project, several wrapper modules export functions again, sometimes under another name. Which plan finds all the calls before the change?',
      },
      options: [
        {
          id: 'names-then-each',
          text: {
            es: 'Identificar con qué nombres se exporta y buscar cada nombre con Grep en todo el código',
            en: 'Identify the names it is exported under and search for each one with Grep across the code',
          },
          correct: true,
          why: {
            es: 'Una llamada puede usar cualquiera de los nombres exportados. La guía del examen da ese orden: primero todos los nombres y después una búsqueda por cada uno.[^ccar-f-guide]',
            en: 'A call can use any of the exported names. The exam guide gives that order: first all the names, then a search for each one.[^ccar-f-guide]',
          },
        },
        {
          id: 'one-search',
          text: {
            es: 'Buscar `parseDate` con Grep en todo el código y corregir cada archivo que aparezca en la lista',
            en: 'Search for `parseDate` with Grep across the code and correct each file that comes up in the list',
          },
          correct: false,
          why: {
            es: 'La lista tendría solo los archivos donde está escrito `parseDate`. Los que llaman a la función con otro nombre quedarían sin corregir.',
            en: 'The list would have only the files where `parseDate` is written. The ones that call the function by another name would be left uncorrected.',
          },
        },
        {
          id: 'glob-date',
          text: {
            es: 'Buscar `**/*date*` con Glob y corregir las llamadas que haya en los archivos de la lista',
            en: 'Search for `**/*date*` with Glob and correct the calls in the files on the list',
          },
          correct: false,
          why: {
            es: 'Un archivo puede llamar a la función sin llevar `date` en su nombre, como la pantalla de citas. Glob no ve lo que hay dentro.',
            en: 'A file can call the function without having `date` in its name, such as the appointments screen. Glob doesn’t see what is inside.',
          },
        },
        {
          id: 'tests-tell',
          text: {
            es: 'Cambiar la función, ejecutar las pruebas con Bash y corregir las llamadas que fallen',
            en: 'Change the function, run the tests with Bash and correct the calls that fail',
          },
          correct: false,
          why: {
            es: 'Las pruebas solo avisan de las llamadas que ejecutan, y una pantalla sin pruebas fallaría con los clientes. Sirven para comprobar, después de haber buscado.',
            en: 'Tests only warn about the calls they run, and a screen with no tests would fail in front of customers. They are good for checking, after you have searched.',
          },
        },
      ],
    },
    {
      id: 'quiz-choir-lyrics',
      type: 'single',
      objective: 'fix-edit',
      prompt: {
        es: 'Un coro guarda la letra de sus canciones en archivos de texto, y Claude marca en ellos dónde respirar. A veces la marca va en una sola de las repeticiones del estribillo. Si Edit falla porque el texto no es único, Claude prueba con más líneas vecinas. En algunas canciones eso no basta, porque esas líneas también se repiten. ¿Qué conviene indicarle para esas canciones?',
        en: 'A choir keeps its song lyrics in text files, and Claude marks in them where to breathe. Sometimes the mark goes in only one of the times the chorus appears. If Edit fails because the text isn’t unique, Claude tries with more of the lines around it. In some songs that isn’t enough, because those lines repeat too. What should the choir tell it to do with those songs?',
      },
      options: [
        {
          id: 'read-write',
          text: {
            es: 'Abrir el archivo entero con Read y guardarlo entero con Write, con la marca en su lugar',
            en: 'Open the whole file with Read and save the whole file with Write, with the mark in place',
          },
          correct: true,
          why: {
            es: 'Las líneas vecinas tampoco señalan el lugar, y la guía del examen da esta alternativa para ese caso.[^ccar-f-guide] Con toda la letra a la vista, Claude sabe en qué repetición va la marca y la escribe solo ahí.',
            en: 'The lines around it don’t point to the place either, and the exam guide gives this fallback for that case.[^ccar-f-guide] With all the lyrics in view, Claude knows which chorus takes the mark and writes it only there.',
          },
        },
        {
          id: 'mark-every-chorus',
          text: {
            es: 'Llamar a Edit con `replace_all: true`, para que la marca llegue también a esa repetición',
            en: 'Call Edit with `replace_all: true`, so that the mark reaches that chorus as well',
          },
          correct: false,
          why: {
            es: 'La marca quedaría en todas las repeticiones, y debe ir en una sola. Esa opción conviene cuando todas las apariciones deben cambiar.',
            en: 'The mark would end up in every chorus, and it belongs in only one. That option fits when every occurrence has to change.',
          },
        },
        {
          id: 'write-chorus-only',
          text: {
            es: 'Guardar el archivo con Write, solo con el estribillo marcado, para no tocar lo demás',
            en: 'Save the file with Write, containing only the marked chorus, to leave the rest alone',
          },
          correct: false,
          why: {
            es: 'Write reemplaza todo el contenido, así que se perdería el resto de la canción. Para conservarlo, el texto que recibe tiene que incluir la letra completa.',
            en: 'Write replaces all the content, so the rest of the song would be lost. To keep it, the text it receives has to include the complete lyrics.',
          },
        },
        {
          id: 'same-call-again',
          text: {
            es: 'Repetir la misma llamada a Edit hasta tres veces y, si falla, pasar a otra canción',
            en: 'Repeat the same Edit call up to three times and, if it fails, go on to another song',
          },
          correct: false,
          why: {
            es: 'El archivo y la llamada son los mismos, así que el error también lo será. La canción se quedaría sin su marca, aunque hay otra forma de escribirla.',
            en: 'The file and the call are the same, so the error will be too. The song would be left without its mark, although there is another way to write it.',
          },
        },
      ],
    },
    {
      id: 'quiz-cafe-replace-all',
      type: 'single',
      objective: 'fix-edit',
      prompt: {
        es: 'Una cafetería tiene su carta en el archivo `menu.ts` y le pide a Claude cuatro cambios. ¿En cuál conviene llamar a Edit con `replace_all: true`?',
        en: 'A café keeps its menu in the file `menu.ts` and asks Claude for four changes. In which one does it make sense to call Edit with `replace_all: true`?',
      },
      options: [
        {
          id: 'rename-variable',
          text: {
            es: 'Cambiar la variable `cupSize` por `drinkSize` en las nueve líneas que la usan',
            en: 'Change the variable `cupSize` to `drinkSize` in the nine lines that use it',
          },
          correct: true,
          why: {
            es: 'Todas las apariciones deben cambiar, y con esa opción basta una llamada. Antes conviene comprobar que el texto no sea parte de otro nombre, como `cupSizeLabel`, porque también cambiaría.',
            en: 'Every occurrence has to change, and with that option one call is enough. First check that the text isn’t part of another name, such as `cupSizeLabel`, because that would change too.',
          },
        },
        {
          id: 'one-price',
          text: {
            es: 'Subir de 3 a 4 el café grande, cuando otras dos bebidas también cuestan 3',
            en: 'Raise the large coffee from 3 to 4, when two other drinks also cost 3',
          },
          correct: false,
          why: {
            es: 'Subirían las tres bebidas, y la llamada terminaría sin ningún error. Aquí Edit necesita un texto que incluya el nombre del café grande.',
            en: 'All three drinks would go up, and the call would end with no error. Here Edit needs text that includes the name of the large coffee.',
          },
        },
        {
          id: 'unique-description',
          text: {
            es: 'Corregir la descripción del té verde, que está una sola vez en todo el archivo',
            en: 'Correct the description of the green tea, which is in the file only once',
          },
          correct: false,
          why: {
            es: 'Con un texto único, Edit funciona sin esa opción. Si se deja puesta, se pierde el aviso que da el error cuando el texto está en más lugares de los que se creía.',
            en: 'With unique text, Edit works without that option. Leaving it on loses the warning the error gives when the text is in more places than you thought.',
          },
        },
        {
          id: 'new-drink',
          text: {
            es: 'Agregar un jugo al final de la lista, después de la última bebida que hay',
            en: 'Add a juice at the end of the list, after the last drink that is there',
          },
          correct: false,
          why: {
            es: 'El jugo va en un solo lugar. Conviene que Edit busque un texto único del final de la lista y lo reemplace por ese mismo texto y el jugo.',
            en: 'The juice goes in a single place. Edit should look for unique text at the end of the list and replace it with that same text plus the juice.',
          },
        },
      ],
    },
  ],
  flashcards: [
    {
      id: 'card-grep-glob',
      front: {
        es: '¿Dónde busca Grep y dónde busca Glob?',
        en: 'Where does Grep look, and where does Glob look?',
      },
      back: {
        es: 'Grep, dentro de los archivos. Glob, en sus nombres y rutas.',
        en: 'Grep looks inside the files. Glob looks at their names and paths.',
      },
    },
    {
      id: 'card-entry-point',
      front: {
        es: '¿Por dónde se empieza a leer un programa desconocido?',
        en: 'Where do you start reading a program you don’t know?',
      },
      back: {
        es: 'Por un punto de entrada: Grep busca algo que usted ya conoce, y Read sigue las importaciones desde ese archivo.',
        en: 'At an entry point: Grep searches for something you already know, and Read follows the imports from that file.',
      },
    },
    {
      id: 'card-second-name',
      front: {
        es: '¿Por qué Grep puede no mostrar todos los usos de una función?',
        en: 'Why might Grep not show every use of a function?',
      },
      back: {
        es: 'Porque un módulo la exporta con otro nombre. Identifique todos los nombres exportados y busque cada uno.',
        en: 'Because a module exports it under another name. Identify all the exported names and search for each one.',
      },
    },
    {
      id: 'card-edit-conditions',
      front: {
        es: '¿Qué dos cosas debe cumplir el texto que Edit va a reemplazar?',
        en: 'What two things must be true of the text Edit is going to replace?',
      },
      back: {
        es: 'Estar en el archivo tal cual, con los mismos espacios, y aparecer una sola vez.',
        en: 'It is in the file exactly as written, with the same spaces, and it appears only once.',
      },
    },
    {
      id: 'card-more-context',
      front: {
        es: 'El texto aparece tres veces, con líneas vecinas distintas, y solo hay que cambiar una. ¿Qué se prueba primero?',
        en: 'The text appears three times, with different lines around it, and only one has to change. What do you try first?',
      },
      back: {
        es: 'Edit con un texto más largo, que incluya líneas vecinas que solo tiene ese lugar.',
        en: 'Edit with a longer piece of text, including nearby lines that only that place has.',
      },
    },
    {
      id: 'card-read-write',
      front: {
        es: 'Ningún texto del archivo es único. ¿Cómo se hace el cambio?',
        en: 'No text in the file is unique. How do you make the change?',
      },
      back: {
        es: 'Read para abrir el archivo entero y Write para guardarlo entero, con el cambio en su sitio.',
        en: 'Read to open the whole file and Write to save the whole file, with the change in place.',
      },
    },
    {
      id: 'card-replace-all',
      front: {
        es: '¿Cuándo conviene `replace_all: true`?',
        en: 'When does `replace_all: true` make sense?',
      },
      back: {
        es: 'Cuando deben cambiar todas las apariciones del texto, como el nombre de una variable en un archivo.',
        en: 'When every occurrence of the text has to change, such as the name of a variable in a file.',
      },
    },
  ],
}
