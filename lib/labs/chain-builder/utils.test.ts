import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  EDGES,
  FRAMES,
  KIN,
  MARK_PATHS,
  MARK_SIZE,
  MAX_LINKS,
} from '@/lib/labs/chain-builder/constants'
import type {
  ChainDrawing,
  ChainFrame,
  ChainState,
  ChainText,
  Point,
} from '@/lib/labs/chain-builder/types'
import {
  addLink,
  clearLinks,
  describeChain,
  describeDrawing,
  describeGoal,
  drawChain,
  findChains,
  givesFor,
  passThrough,
  piecePaths,
  readChain,
  removeLink,
  startChain,
  takesLookalike,
} from '@/lib/labs/chain-builder/utils'
import type { ChainBuilderSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const services = labSample('chain-builder', 'aws-ai-services')
const models = labSample('chain-builder', 'foundation-models')

const SAMPLES: [string, ChainBuilderSpec][] = [
  ['aws-ai-services', services],
  ['foundation-models', models],
]

const shortest = ({ connectors, orders }: ChainBuilderSpec, id: string) => {
  const order = orders.find((item) => item.id === id)
  return order && findChains(connectors, order.from, order.to)[0]
}

const connector = (spec: ChainBuilderSpec, id: string) => {
  const found = spec.connectors.find((item) => item.id === id)
  if (!found) throw new Error(`No connector ${id}`)
  return found
}

/** The lab with one job on screen and some connectors added to it. */
const build = (
  spec: ChainBuilderSpec,
  order: string,
  chain: readonly string[] = [],
): ChainState =>
  chain.reduce((state, id) => addLink(spec, state, id), {
    ...startChain(spec),
    order,
  })

const read = (
  spec: ChainBuilderSpec,
  order: string,
  chain: readonly string[],
  locale: 'es' | 'en' = 'en',
) => describeChain(spec, build(spec, order, chain), locale)

/** Every chain a reader can build, for every job. */
const everyState = (spec: ChainBuilderSpec): ChainState[] => {
  const longer = (chains: string[][]) =>
    chains.flatMap((chain) => spec.connectors.map(({ id }) => [...chain, id]))
  const ones = longer([[]])
  const twos = longer(ones)
  return spec.orders.flatMap(({ id }) =>
    [[], ...ones, ...twos, ...longer(twos)].map((chain) =>
      build(spec, id, chain),
    ),
  )
}

describe('findChains', () => {
  it.each([
    ['interview', ['transcribe', 'translate', 'polly']],
    ['voice-messages', ['transcribe', 'comprehend']],
    ['comments', ['comprehend']],
  ])('finds the services for %s, in order', (id, chain) => {
    expect(shortest(services, id)).toEqual(chain)
  })

  it('finds the two models that compare photos', () => {
    expect(shortest(models, 'similar')).toEqual(['multimodal', 'embeddings'])
  })

  it('never goes past the longest chain the lab has room for', () => {
    for (const { connectors, orders } of [services, models])
      for (const { from, to } of orders)
        for (const chain of findChains(connectors, from, to))
          expect(chain.length).toBeLessThanOrEqual(MAX_LINKS)
  })
})

describe('passThrough', () => {
  it('gives nothing when the connector does not take what arrives', () => {
    expect(passThrough(connector(models, 'llm'), 'photo')).toBeUndefined()
    expect(passThrough(connector(models, 'multimodal'), 'photo')).toBe(
      'description',
    )
  })
})

describe('takesLookalike', () => {
  it.each([
    ['rekognition', 'scan', true],
    ['textract', 'photo', true],
    ['polly', 'photo', false],
    ['textract', 'scan', false],
    // A call is speech: "Transcribe does not take a call" would be false.
    ['transcribe', 'call', true],
    ['lex', 'audio-en', true],
    ['lex', 'text-en', false],
  ])('%s with %s: %s', (id, form, expected) => {
    expect(takesLookalike(connector(services, id), services.forms, form)).toBe(
      expected,
    )
  })
})

describe('givesFor', () => {
  it.each([
    [services, 'textract', 'photo', ['text']],
    [services, 'transcribe', 'call', ['text']],
    [services, 'polly', 'photo', []],
    [models, 'llm', 'poster-idea', ['text', 'code']],
    [models, 'diffusion', 'catalog', ['drawing']],
    [models, 'multimodal', 'photo', ['text', 'table']],
  ] as const)(
    'says what comes out for that kind of form, case %#',
    (spec, id, form, gives) => {
      expect(givesFor(connector(spec, id), spec.forms, form)).toEqual(gives)
    },
  )
})

describe('a chain', () => {
  it('opens empty, on the first job and with nothing solved', () => {
    for (const [, spec] of SAMPLES) {
      const state = startChain(spec)
      const { order, chain, isDone } = readChain(spec, state)
      expect(order).toBe(spec.orders[0])
      expect(chain).toEqual([])
      expect(isDone).toBe(false)
      expect(describeGoal(spec, state, 'es').reached).toBe(false)
    }
  })

  it('needs three services in a row for the interview', () => {
    const { run, isDone } = readChain(
      services,
      build(services, 'interview', ['transcribe', 'translate', 'polly']),
    )
    expect(run).toEqual({
      forms: ['audio-en', 'text-en', 'text-fr', 'audio-fr'],
      stop: null,
    })
    expect(isDone).toBe(true)
    for (const [order, short] of [
      ['interview', ['transcribe', 'polly']],
      ['voice-messages', ['comprehend']],
    ] as const)
      expect(readChain(services, build(services, order, short)).isDone).toBe(
        false,
      )
  })

  it('leaves the piece where it was when a connector does not take it', () => {
    const { run, current } = readChain(
      models,
      build(models, 'old-record', ['llm', 'multimodal']),
    )
    expect(run).toEqual({
      forms: ['old-card'],
      stop: { at: 0, reason: 'refused' },
    })
    expect(current.id).toBe('old-card')
  })

  it('lets a multimodal model do what a text-only one refuses', () => {
    const tryWith = (id: string) =>
      readChain(models, build(models, 'old-record', [id])).isDone
    expect(tryWith('llm')).toBe(false)
    expect(tryWith('multimodal')).toBe(true)
  })

  it('takes either model for a job with text alone', () => {
    for (const id of ['llm', 'multimodal'])
      expect(readChain(models, build(models, 'sum-up', [id])).isDone).toBe(true)
  })

  it('starts again from the first form when the last one goes', () => {
    const done = build(services, 'voice-messages', ['transcribe', 'comprehend'])
    const shorter = removeLink(services, done)
    expect(readChain(services, shorter).run.forms).toEqual([
      'audio-en',
      'text-en',
    ])
    expect(readChain(services, clearLinks(services, done)).chain).toEqual([])
  })

  it('keeps a job solved, whatever the reader does with it next', () => {
    const done = build(services, 'comments', ['comprehend'])
    expect(done.solved).toEqual(['comments'])
    expect(clearLinks(services, done).solved).toEqual(['comments'])
    expect(addLink(services, done, 'lex').solved).toEqual(['comments'])
  })

  it('has room for three connectors', () => {
    const full = build(services, 'comments', ['lex', 'lex', 'lex'])
    expect(addLink(services, full, 'polly')).toBe(full)
  })

  it.each(SAMPLES)(
    'reaches the goal of %s with one chain per job',
    (_, spec) => {
      let state = startChain(spec)
      for (const { id, from, to } of spec.orders) {
        expect(describeGoal(spec, state, 'es').reached).toBe(false)
        const [chain = []] = findChains(spec.connectors, from, to)
        state = chain.reduce((now, link) => addLink(spec, now, link), {
          ...state,
          order: id,
        })
      }
      const { reached, text } = describeGoal(spec, state, 'en')
      expect(reached).toBe(true)
      expect(text).toBe(spec.finding.en)
    },
  )
})

describe('what the lab says', () => {
  it('names both ends before the first step', () => {
    expect(read(services, 'archive', [], 'es')).toBe(
      'Tiene «Foto» y hace falta «Lo que muestra la foto». Agregue el primer paso.',
    )
  })

  it('says what went in and what came out', () => {
    expect(read(services, 'interview', ['transcribe'])).toBe(
      'Amazon Transcribe took “Speech in English” and gave “Text in English”. You still need “Speech in French”.',
    )
  })

  it('says when there is no room for another step', () => {
    expect(
      read(services, 'interview', ['transcribe', 'polly', 'transcribe'], 'es'),
    ).toMatch(/Ya hay 3 pasos: quite el último para probar otro\.$/)
  })

  it.each([
    [
      'letters',
      'rekognition',
      'does accept a photo, but here it gives labels,',
    ],
    ['archive', 'textract', 'does accept a photo, but here it gives text,'],
    [
      'song-request',
      'transcribe',
      'does accept a call, but here it gives text,',
    ],
    [
      'interview',
      'lex',
      'does accept audio, but here it gives data in a table,',
    ],
    ['archive', 'polly', 'could not take “Photo”. Here it accepts text.'],
  ])('tells a shape from a purpose: %s with %s', (order, id, says) => {
    expect(read(services, order, [id])).toContain(says)
  })

  it('names a service as it is, and puts a colon after a kind of model', () => {
    expect(read(services, 'archive', ['textract'], 'es')).toBe(
      'Amazon Textract sí recibe una foto, pero aquí entrega texto, y el trabajo pide «Lo que muestra la foto». Quítelo y pruebe con otro.',
    )
    expect(read(models, 'poster', ['llm'], 'es')).toBe(
      'LLM (solo texto): sí recibe texto, pero aquí entrega texto o código, y el trabajo pide «Imagen del afiche». Quítelo y pruebe con otro.',
    )
  })

  it('lists every shape a connector takes', () => {
    expect(read(models, 'similar', ['embeddings'], 'es')).toBe(
      'Embeddings (solo texto): no pudo recibir «Foto de una pieza». Aquí recibe texto o datos en una tabla. Quítelo y pruebe con otro.',
    )
  })

  it('says that what comes after a stop gets nothing', () => {
    expect(read(services, 'archive', ['polly'])).toMatch(/try another one\.$/)
    expect(read(services, 'archive', ['polly', 'polly'])).toMatch(
      /Everything after this step has to wait\. Remove steps until .* is gone\.$/,
    )
  })

  it.each([
    ['a stop', models, 'sum-up', ['llm', 'llm'], 'Summary'],
    [
      'another change',
      services,
      'letters',
      ['textract', 'polly', 'transcribe'],
      'Speech in English',
    ],
  ] as const)(
    'says when the job was done before %s',
    (_, spec, order, chain, wanted) => {
      expect(read(spec, order, chain)).toBe(
        `You had already reached “${wanted}”, which is what the job asks for. Remove what you added after it.`,
      )
    },
  )

  it('explains a finished chain, and says when it had spare steps', () => {
    const { why } = services.orders.find(({ id }) => id === 'comments') ?? {}
    expect(read(services, 'comments', ['comprehend'])).toBe(why?.en)
    const round = ['polly', 'transcribe', 'comprehend']
    expect(read(services, 'comments', round)).toBe(
      `${why?.en} This chain works too, although one step was enough.`,
    )
  })

  it('counts the jobs done', () => {
    const state = build(services, 'comments', ['comprehend'])
    expect(describeGoal(services, state, 'es')).toEqual({
      reached: false,
      text: 'Resuelva los 6 trabajos.',
      hint: 'Resueltos: 1 de 6.',
    })
  })

  it('describes the drawing at each step', () => {
    const describe = (order: string, chain: string[]) =>
      describeDrawing(services, build(services, order, chain), 'es')
    expect(describe('archive', [])).toBe(
      'Cadena. Entra «Foto» y se pide «Lo que muestra la foto». Entre un extremo y otro todavía no hay nada.',
    )
    expect(describe('archive', ['rekognition'])).toMatch(
      /Amazon Rekognition entrega «Lo que muestra la foto»\. La cadena está cerrada/,
    )
    expect(describe('archive', ['polly', 'lex'])).toMatch(
      /Amazon Polly tiene un hueco con otra forma, para recibir texto\. Una cruz indica que lo que llega no entra\. Amazon Lex se queda esperando\.$/,
    )
    expect(describe('archive', ['textract'])).toMatch(
      /Amazon Textract recibe lo que llega y entrega texto\. Una cruz indica que eso no sirve para el trabajo\.$/,
    )
  })

  it.each(SAMPLES)('leaves no gap unfilled in %s', (_, spec) => {
    for (const state of everyState(spec))
      for (const locale of LOCALES)
        expect(
          [
            describeChain(spec, state, locale),
            describeDrawing(spec, state, locale),
          ].join(' '),
        ).not.toMatch(/[{}]|undefined|  /)
  })
})

/** Every place a path goes through, with the control points of its curves. */
const placesOf = (path: string): Point[] =>
  [...path.matchAll(/(-?[\d.]+) (-?[\d.]+)/g)].map(([, x, y]) => ({
    x: Number(x),
    y: Number(y),
  }))

/**
 * The width of a line in Figtree's semibold, in font sizes. It errs on the wide
 * side: measured in a browser, every name in the samples takes 3 to 17% less.
 */
const measure = (line: string): number =>
  [...line].reduce((width, character) => {
    if (/[iljtfrI.,'() -]/.test(character)) return width + 0.36
    if (/[mwMW]/.test(character)) return width + 0.88
    return width + (/[A-Z]/.test(character) ? 0.7 : 0.58)
  }, 0)

const textBox = ({ x, y, lines, anchor }: ChainText, frame: ChainFrame) => {
  const width = Math.max(...lines.map(measure)) * frame.fontSize
  const left = x - { start: 0, middle: width / 2, end: width }[anchor]
  return {
    left,
    right: left + width,
    top: y - frame.fontSize * 0.8,
    bottom: y + (lines.length - 1) * frame.lineHeight + frame.fontSize * 0.25,
  }
}

type Box = ReturnType<typeof textBox>

const moveBox = (box: Box, { x, y }: Point): Box => ({
  left: box.left + x,
  right: box.right + x,
  top: box.top + y,
  bottom: box.bottom + y,
})

/** Where each text of a drawing ends up, once everything is still. */
const textsOf = ({ frame, shift, ...drawing }: ChainDrawing): Box[] => {
  const { start, startCaption, links, wanted } = drawing
  const chain = [
    startCaption,
    start.label,
    ...links.map((l) => l.result?.label),
  ]
  const inChain = chain.flatMap((text) =>
    text ? [moveBox(textBox(text, frame), shift)] : [],
  )
  const names = links.map(({ block }) =>
    moveBox(textBox(block.name, frame), {
      x: block.x + shift.x,
      y: block.y + shift.y,
    }),
  )
  const last = [wanted.label, wanted.caption].flatMap((text) =>
    text ? [moveBox(textBox(text, frame), wanted)] : [],
  )
  return [...inChain, ...names, ...last]
}

const overlap = (a: Box, b: Box): boolean =>
  Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0 &&
  Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0

describe.each(Object.entries(FRAMES))('the %s drawing', (name, frame) => {
  const alongOf = ({ x, y }: Point) => (frame.axis === 'x' ? x : y)
  const { body, reach } = frame.piece
  const open = frame.end - frame.cap.length - body

  it.each(SAMPLES)('fits every chain of %s', (_, spec) => {
    // One assertion for each list: thousands of them would take seconds.
    const gaps = { open: [0], closed: [0], center: [0], moved: [0] }
    const texts: Box[] = []
    for (const state of everyState(spec))
      for (const locale of LOCALES) {
        const drawing = drawChain(spec, state, frame, locale)
        const { links, wanted, cross, shift, isDone, start } = drawing
        texts.push(...textsOf(drawing))
        if (isDone) {
          const last = links.at(-1)?.result
          const end = last ? alongOf(last) + alongOf(shift) : Number.NaN
          const after = frame.end - alongOf(wanted) - body - frame.cap.length
          gaps.closed.push(Math.abs(end - alongOf(wanted)))
          gaps.center.push(Math.abs(after - alongOf(shift)))
          gaps.moved.push(alongOf(shift))
          continue
        }
        const ends = [
          alongOf(start) + body + reach,
          ...links.map(
            ({ block, result }) =>
              alongOf(result ?? block) +
              (result ? body + reach : frame.block.length),
          ),
          ...(cross ? [alongOf(cross) + 10] : []),
        ]
        gaps.open.push(Math.max(...ends) - open)
        gaps.closed.push(Math.abs(alongOf(wanted) - open))
      }
    expect(Math.max(...gaps.open)).toBeLessThanOrEqual(0)
    expect(Math.max(...gaps.closed)).toBeCloseTo(0)
    expect(Math.max(...gaps.center)).toBeCloseTo(0, 1)
    expect(Math.min(...gaps.moved)).toBeGreaterThanOrEqual(0)

    const edge = (pick: (box: Box) => number) =>
      texts.map(pick).sort((m, n) => m - n)
    expect(edge(({ left }) => left)[0]).toBeGreaterThanOrEqual(0)
    expect(edge(({ right }) => right).at(-1)).toBeLessThanOrEqual(frame.width)
    expect(edge(({ top }) => top)[0]).toBeGreaterThanOrEqual(-1)
    expect(edge(({ bottom }) => bottom).at(-1)).toBeLessThanOrEqual(
      frame.height,
    )
  })

  it.each(SAMPLES)('keeps the texts of %s apart', (_, spec) => {
    const touching = everyState(spec).filter((state) => {
      const texts = textsOf(drawChain(spec, state, frame, 'es'))
      return texts.some((text, index) =>
        texts.slice(index + 1).some((other) => overlap(text, other)),
      )
    })
    expect(touching).toEqual([])
  })

  it.each(SAMPLES)('never cuts a name of %s short', (_, spec) => {
    for (const state of everyState(spec))
      for (const locale of LOCALES) {
        const { links, start, wanted } = drawChain(spec, state, frame, locale)
        const lines = [
          ...(start.label?.lines ?? []),
          ...wanted.label.lines,
          ...links.flatMap(({ block, result }) => [
            ...block.name.lines,
            ...(result?.label?.lines ?? []),
          ]),
        ]
        expect(lines.join()).not.toContain('…')
      }
  })

  it('marks where the piece stopped, before a block or after it', () => {
    const draw = (id: string) =>
      drawChain(services, build(services, 'archive', [id]), frame, 'en')
    const refused = draw('polly')
    const unhelpful = draw('textract')
    const place = ({ cross, links }: ChainDrawing) =>
      cross && links[0] && alongOf(cross) - alongOf(links[0].block)
    expect(place(refused)).toBeLessThan(0)
    expect(place(unhelpful)).toBeGreaterThan(frame.block.length + body + reach)
    expect(refused.start.attempt).not.toBeNull()
    expect(refused.links[0]?.place?.mark).toBe('text')
    expect(refused.links[0]?.result).toBeNull()
    expect(unhelpful.start.attempt).toBeNull()
    expect(unhelpful.links[0]?.place).toBeNull()
  })

  it('draws what came out of a connector that does not help', () => {
    const { start, links } = drawChain(
      models,
      build(models, 'poster', ['llm']),
      frame,
      'en',
    )
    expect(start.look).toBe('current')
    expect(links[0]?.result).toMatchObject({ mark: 'text', look: 'other' })
    expect(links[0]?.result?.label?.lines.join(' ')).toBe('Text or code')
  })

  it('shows only the last form as the piece', () => {
    const { start, links } = drawChain(
      services,
      build(services, 'interview', ['transcribe', 'translate', 'textract']),
      frame,
      'en',
    )
    expect(start.look).toBe('passed')
    expect(links.map(({ result }) => result?.look)).toEqual([
      'passed',
      'current',
      undefined,
    ])
  })

  it('cuts into a block the same edge its piece has', () => {
    const drawing = drawChain(
      services,
      build(services, 'song-request', ['lex']),
      frame,
      'en',
    )
    const [link] = drawing.links
    if (!link) throw new Error('The chain has one block')
    const { piece } = piecePaths('call', frame)
    const inDrawing = (path: string, { x, y }: Point) =>
      placesOf(path).map((place) =>
        [place.x + x, place.y + y].map((n) => n.toFixed(1)).join(),
      )
    const notch = inDrawing(link.block.path, link.block)
    const front = inDrawing(piece, drawing.start).slice(-6)
    expect(front.filter((place) => notch.includes(place))).toHaveLength(6)
  })

  it('keeps its text readable', () => {
    const onScreen = name === 'narrow' ? 309 : 640
    expect((frame.fontSize * onScreen) / frame.width).toBeGreaterThanOrEqual(13)
  })

  it('has room for a mark in every piece', () => {
    expect(MARK_SIZE).toBeLessThanOrEqual(body)
    expect(MARK_SIZE).toBeLessThanOrEqual(frame.piece.size)
  })
})

describe('the shapes', () => {
  it('gives every form a mark of its own, and an edge to every kind', () => {
    expect(new Set(Object.values(MARK_PATHS)).size).toBe(9)
    const edges = Object.entries(EDGES)
      .filter(([mark]) => !Object.keys(KIN).includes(mark))
      .map(([, edge]) => edge)
    expect(new Set(edges).size).toBe(edges.length)
    // What takes speech takes a call, so the piece has to fit.
    expect(EDGES.call).toBe(EDGES.audio)
  })
})
