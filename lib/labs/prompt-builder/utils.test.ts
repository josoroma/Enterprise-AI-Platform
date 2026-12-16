import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { OFF } from '@/lib/labs/constants'
import {
  FRAMES,
  LANES,
  LETTER_WIDTH,
  MAX_OUT_ROWS,
} from '@/lib/labs/prompt-builder/constants'
import type { Frame, Place, PromptState } from '@/lib/labs/prompt-builder/types'
import {
  askAgain,
  choosePiece,
  countTokens,
  countWords,
  describeGoal,
  describeOrigin,
  describePrompt,
  describeWindow,
  drawThreads,
  drawWindow,
  everyChoice,
  goodAnswers,
  leastTokens,
  listParts,
  longestRequest,
  needsMet,
  readText,
  roomOf,
  startPrompt,
  takenAway,
  threadPath,
  titleNeeds,
  togglePiece,
  viewAnswer,
  viewNeeds,
  writeAnswer,
} from '@/lib/labs/prompt-builder/utils'
import type { Choices } from '@/lib/labs/rules'
import { labSample } from '@/lib/testing/lab-sample'

const notice = labSample('prompt-builder', 'your-first-prompt')
const cakes = labSample('prompt-builder', 'context-engineering')
const samples = [
  ['your-first-prompt', notice],
  ['context-engineering', cakes],
] as const

type Spec = typeof notice

const sizesOf = (spec: Spec) =>
  goodAnswers(spec)
    .map((choices) => countTokens(spec.request.tokens, spec.pieces, choices))
    .toSorted((a, b) => a - b)

/** Sends these pieces from the start, one action at a time. */
const send = (spec: Spec, choices: Choices): PromptState =>
  Object.entries(choices).reduce(
    (state, [piece, version]) => choosePiece(spec, state, piece, version),
    startPrompt(spec),
  )

/** As it reads, whichever spaces keep a number beside its word. */
const plain = (text: string) => text.replaceAll('\u00a0', ' ')

const windowOf = ({ window }: Spec) => {
  if (!window) throw new Error('This sample has a window')
  return window
}

describe('the two prompts', () => {
  it('have few good combinations among many', () => {
    expect(everyChoice(notice)).toHaveLength(16)
    expect(sizesOf(notice)).toEqual([130, 180])
    expect(everyChoice(cakes)).toHaveLength(108)
    const sizes = sizesOf(cakes)
    expect(sizes).toHaveLength(5)
    expect([sizes[0], sizes.at(-1)]).toEqual([390, 710])
    expect(roomOf(cakes)).toBe(800)
  })

  it('do not need the example, nor the prices', () => {
    expect(leastTokens(notice)).toBe(130)
    expect(goodAnswers(notice).map(({ example }) => example)).toContain(OFF)
    expect(leastTokens(cakes)).toBe(390)
    expect(goodAnswers(cakes).map(({ prices }) => prices)).toContain(OFF)
  })

  it.each(samples)('get an answer from every combination: %s', (_, spec) => {
    for (const choices of everyChoice(spec))
      expect(writeAnswer(spec.lines, choices).length).toBeGreaterThan(0)
  })

  it.each(samples)('can be solved one piece at a time: %s', (_, spec) => {
    const start = startPrompt(spec)
    expect(start.met).toBeNull()
    expect(viewNeeds(spec, start, 'es').some(({ isMet }) => isMet)).toBe(false)
    for (const choices of goodAnswers(spec)) {
      const state = send(spec, choices)
      expect(state.met).toEqual(choices)
      expect(viewNeeds(spec, state, 'es').every(({ isMet }) => isMet)).toBe(
        true,
      )
    }
  })
})

describe('the state', () => {
  it('opens empty without a window and too full with one', () => {
    expect(Object.values(startPrompt(notice).now.choices)).toEqual(
      notice.pieces.map(() => OFF),
    )
    const { choices } = startPrompt(cakes).now
    expect(countTokens(cakes.request.tokens, cakes.pieces, choices)).toBe(2270)
    expect(viewAnswer(cakes, startPrompt(cakes), 'es')).toBeNull()
  })

  it('puts a piece back with the version it had', () => {
    let state = choosePiece(cakes, startPrompt(cakes), 'tools', 'short')
    state = togglePiece(cakes, state, 'tools', false)
    expect(state.now.choices.tools).toBe(OFF)
    state = togglePiece(cakes, state, 'tools', true)
    expect(state.now.choices.tools).toBe('short')
  })

  it('ignores a choice that changes nothing', () => {
    const state = startPrompt(cakes)
    expect(choosePiece(cakes, state, 'tools', 'full')).toBe(state)
  })

  it('keeps the challenge met while the reader goes on trying', () => {
    const good = send(notice, { context: 'on', format: 'on', gap: 'on' })
    const worse = togglePiece(notice, good, 'context', false)
    expect(worse.met).toEqual(good.met)
    expect(describeGoal(notice, worse, 130, 'es')).toBe(
      describeGoal(notice, good, 130, 'es'),
    )
  })
})

describe('viewAnswer', () => {
  it('changes only invented lines when the reader asks again', () => {
    for (const [, spec] of samples)
      for (const choices of everyChoice(spec)) {
        const state = askAgain({ ...send(spec, choices) })
        for (const { mark, status } of viewAnswer(spec, state, 'en') ?? [])
          expect(status).toBe(mark === 'invented' ? 'changed' : null)
      }
  })

  it('goes back to the first text the next time', () => {
    const text = (state: PromptState) =>
      viewAnswer(notice, state, 'en')?.[1]?.text
    const start = startPrompt(notice)
    expect(text(askAgain(start))).not.toBe(text(start))
    const twice = askAgain(askAgain(start))
    expect(text(twice)).toBe(text(start))
    expect(text(askAgain(twice))).toBe(text(askAgain(start)))
  })

  it('ties each line to every piece it needs, all of them in the stack', () => {
    for (const [, spec] of samples)
      for (const choices of everyChoice(spec))
        for (const { mark, from } of viewAnswer(
          spec,
          send(spec, choices),
          'es',
        ) ?? []) {
          if (mark !== 'invented')
            expect(from.length > 0).toBe(mark !== 'plain')
          for (const piece of from) expect(choices[piece]).not.toBe(OFF)
        }
    const both = viewAnswer(
      cakes,
      send(cakes, { prices: OFF, history: 'short', tools: 'short' }),
      'es',
    )
    expect(both?.map(({ from }) => from)).toEqual([
      ['record', 'history'],
      ['tools'],
    ])
  })

  it('ties an invented line only to the piece its truth came from', () => {
    const invented = (spec: Spec, choices: Choices) =>
      viewAnswer(spec, send(spec, choices), 'es')?.flatMap(
        ({ id, mark, from }) => (mark === 'invented' ? [[id, ...from]] : []),
      )
    // The plumber said which parking lot to use, but not when one reopens.
    expect(invented(notice, { context: 'on' })).toEqual([
      ['parking', 'context'],
    ])
    expect(invented(notice, {})).toEqual([['facts']])
    const cake = { record: OFF, prices: OFF, tools: 'short' }
    // What was said before says walnut. Nothing says that children love it.
    expect(invented(cakes, { ...cake, history: 'short' })).toEqual([
      ['advice', 'history'],
    ])
    expect(invented(cakes, { ...cake, history: OFF })).toEqual([['advice']])
  })

  it('ties a missing fact to the piece that asks to say so', () => {
    const sources = (choices: Choices) =>
      viewAnswer(notice, send(notice, choices), 'es')?.flatMap(
        ({ id, mark, from }) => (mark === 'gap' ? [[id, ...from]] : []),
      )
    expect(sources({ gap: 'on' })).toEqual([['facts', 'gap']])
    expect(sources({ context: 'on', gap: 'on' })).toEqual([
      ['parking', 'context', 'gap'],
    ])
  })

  it('tells a new line from one that changed', () => {
    const lines = viewAnswer(notice, send(notice, { context: 'on' }), 'es')
    expect(lines?.map(({ number, status }) => [number, status])).toEqual([
      [1, null],
      [2, 'changed'],
      [3, 'changed'],
      [4, 'new'],
      [5, null],
    ])
  })
})

describe('readText', () => {
  it('keeps a time on one line', () => {
    const read = (es: string, en: string) => [
      readText({ es, en }, 'es'),
      readText({ es, en }, 'en'),
    ]
    expect(
      read('de 8 a 13 h, por 2 horas', 'from 8 a.m. to 1 p.m. at 2 parks'),
    ).toEqual([
      'de 8 a 13\u00a0h, por 2 horas',
      'from 8\u00a0a.m. to 1\u00a0p.m. at 2 parks',
    ])
  })

  it('is how every line of an answer is read', () => {
    for (const [, spec] of samples)
      for (const locale of LOCALES)
        for (const choices of everyChoice(spec)) {
          const state = send(spec, choices)
          for (const sent of [state, askAgain(state)])
            for (const { text } of viewAnswer(spec, sent, locale) ?? [])
              expect(text).not.toMatch(/\d (?:[ap]\.m\.|h\b)/)
        }
  })
})

describe('describeOrigin', () => {
  it('says what is true in an invented line, when something is', () => {
    expect(describeOrigin('invented', [], 'es')).toBe('Inventada')
    expect(describeOrigin('invented', ['B'], 'es')).toBe(
      'Inventada, con datos de B',
    )
    expect(describeOrigin('invented', ['B'], 'en')).toBe(
      'Made up, with facts from B',
    )
    expect(describeOrigin('gap', ['B', 'E'], 'en')).toBe(
      'Says what’s missing (B and E)',
    )
  })
})

describe('takenAway', () => {
  const gone = (spec: Spec, state: PromptState) =>
    takenAway(spec, state, 'en').map(({ id, number }) => [id, number])

  it('keeps what the last action took out, with its old number', () => {
    const facts = send(notice, { context: 'on' })
    const short = choosePiece(notice, facts, 'format', 'on')
    expect(gone(notice, facts)).toEqual([])
    expect(gone(notice, short)).toEqual([['filler', 5]])
    expect(gone(notice, togglePiece(notice, short, 'context', false))).toEqual([
      ['parking', 4],
    ])
    expect(gone(notice, askAgain(short))).toEqual([])
  })

  it('has nothing to keep while one of the two requests does not fit', () => {
    const fits = send(cakes, {
      prices: OFF,
      history: 'short',
      tools: 'short',
      instructions: OFF,
    })
    expect(gone(cakes, togglePiece(cakes, fits, 'tools', false))).toEqual([
      ['next', 2],
    ])
    // All the tools make 830, so there was no answer to take a line from.
    const over = send(cakes, {
      prices: 'short',
      history: 'short',
      instructions: OFF,
    })
    expect(viewAnswer(cakes, over, 'en')).toBeNull()
    const without = togglePiece(cakes, over, 'tools', false)
    expect(viewAnswer(cakes, without, 'en')).toHaveLength(1)
    expect(gone(cakes, without)).toEqual([])
  })
})

describe('needsMet', () => {
  it('counts what is said, what is made up and the words', () => {
    const [facts, nothing, short] = notice.needs
    const needs = [facts, nothing, short].flatMap((need) => need ?? [])
    const bare = { context: 'off', example: 'off', format: 'off', gap: 'off' }
    const answer = writeAnswer(notice.lines, bare)
    expect(needsMet(needs, answer)).not.toContain('facts')
    expect(needsMet(needs, answer)).not.toContain('nothing')
  })
})

describe('countWords', () => {
  it('counts words and numbers, not marks', () => {
    expect(countWords('El turno es a las 9:30 — sin falta.')).toBe(8)
    expect(countWords(' ')).toBe(0)
  })
})

describe('viewNeeds', () => {
  it('counts the words on screen and the needs met', () => {
    const start = viewNeeds(notice, startPrompt(notice), 'es')
    expect(start.map(({ note }) => note && plain(note))).toEqual([
      null,
      null,
      'ahora: 72',
      null,
    ])
    expect(titleNeeds(start, 'es')).toBe('Requisitos cumplidos: 0 de 4')
    const some = viewNeeds(notice, send(notice, { context: 'on' }), 'en')
    expect(titleNeeds(some, 'en')).toBe('Requirements met: 2 of 4')
  })

  it('meets nothing while the request does not fit', () => {
    const needs = viewNeeds(cakes, startPrompt(cakes), 'es')
    expect(needs.some(({ isMet }) => isMet)).toBe(false)
  })
})

describe('describePrompt', () => {
  const read = (state: PromptState, locale: 'es' | 'en' = 'es') =>
    plain(describePrompt(notice, state, locale))

  it('says what the request alone gives', () => {
    expect(read(startPrompt(notice))).toBe(
      'El modelo recibió solo la parte A. Líneas inventadas: 1. Nada en el tono lo delata.',
    )
  })

  it('names the lines a piece changed, added and took away', () => {
    const added = send(notice, { example: 'on', context: 'on' })
    expect(read(added)).toBe(
      'Con «Lo que dijo el plomero», cambiaron las líneas 1, 2 y 3, y apareció la línea 4; lo demás quedó igual. Líneas inventadas: 1. Nada en el tono lo delata.',
    )
    expect(read(choosePiece(notice, added, 'format', 'on'), 'en')).toBe(
      'With “Form of the answer”, line 5 went away; the rest stayed the same. Made-up lines: 1. Nothing in the tone gives it away.',
    )
    expect(read(togglePiece(notice, added, 'context', false))).toMatch(
      /^Sin «Lo que dijo el plomero», cambiaron .* Líneas copiadas: 3\. /,
    )
  })

  it('quotes the line that changed when the reader asks again', () => {
    expect(read(askAgain(startPrompt(notice)))).toBe(
      'Con la misma solicitud, la línea 2 ahora dice: «El próximo lunes no habrá agua de 14 a 17 h.» También es inventada.',
    )
  })

  it('does not take an answer that stays the same for a true one', () => {
    const good = send(notice, { context: 'on', format: 'on', gap: 'on' })
    expect(read(askAgain(good))).toBe(
      'Al pedir otra vez, la respuesta dice lo mismo. Ninguna línea es inventada. Donde falta un dato, la respuesta lo dice.',
    )
    expect(read(askAgain(send(notice, { example: 'on' })), 'en')).toBe(
      'You asked again, and the answer says the same. Copied lines: 3. The facts are from another case.',
    )
  })

  it('says by how much the request does not fit, and then that it does', () => {
    const start = startPrompt(cakes)
    const say = (state: PromptState) =>
      plain(describePrompt(cakes, state, 'en'))
    expect(say(start)).toMatch(/^The request is 1,470 tokens too long\./)
    const fits = send(cakes, { prices: OFF, history: 'short', tools: 'short' })
    expect(say(fits)).toBe(
      'The request fits now. Free tokens: 260. No line is made up.',
    )
    const more = choosePiece(cakes, fits, 'prices', 'short')
    expect(say(more)).toBe(
      'With “Only the cakes” in “Prices”, the answer stayed the same. No line is made up.',
    )
  })

  it('never leaves a slot empty', () => {
    for (const [, spec] of samples)
      for (const locale of LOCALES)
        for (const choices of everyChoice(spec)) {
          const state = send(spec, choices)
          for (const text of [
            describePrompt(spec, state, locale),
            describePrompt(spec, askAgain(state), locale),
            describeGoal(spec, state, leastTokens(spec), locale),
          ])
            expect(text).not.toMatch(/\{|undefined|NaN|Infinity/)
        }
  })
})

describe('describeGoal', () => {
  it('says whether fewer tokens were enough', () => {
    const say = (choices: Choices) =>
      plain(describeGoal(notice, send(notice, choices), 130, 'en'))
    const lean = { context: 'on', format: 'on', gap: 'on' }
    expect(say({})).toBe('Get an answer that meets the 4 requirements.')
    expect(say(lean)).toMatch(
      /used 130 tokens\. With fewer, it cannot meet all 4 requirements\.$/,
    )
    expect(say({ ...lean, example: 'on' })).toContain('can be done with fewer')
  })
})

describe('drawWindow', () => {
  const window = windowOf(cakes)
  const draw = (choices: Choices, frame: Frame) =>
    drawWindow(
      window,
      listParts(cakes, choices, 'es'),
      longestRequest(cakes),
      frame,
    )

  it.each(Object.entries(FRAMES))(
    'keeps every block to scale and inside: %s',
    (_, frame) => {
      const { height } = draw({}, frame)
      for (const choices of everyChoice(cakes)) {
        const drawing = draw(choices, frame)
        // The same height always, so nothing below moves.
        expect(drawing.height).toBe(height)
        const { answer, bar, blocks } = drawing
        for (const { x, y, width, height: tall } of [answer, bar, ...blocks]) {
          expect(x).toBeGreaterThanOrEqual(0)
          expect(x + width).toBeLessThanOrEqual(frame.width)
          expect(y).toBeGreaterThanOrEqual(frame.labelHeight)
          expect(y + tall).toBeLessThanOrEqual(height)
        }
        const unit = bar.width / window.tokens
        const sum = blocks.reduce((total, { width }) => total + width, 0)
        const tokens = countTokens(cakes.request.tokens, cakes.pieces, choices)
        expect(sum).toBeCloseTo(tokens * unit, 6)
        const inside = blocks.filter(({ isOut }) => !isOut)
        for (const { x, width } of inside)
          expect(x + width).toBeLessThanOrEqual(answer.x + 0.001)
        expect(blocks.some(({ isOut }) => isOut)).toBe(tokens > 800)
      }
    },
  )

  it('splits a block at the edge of the window', () => {
    const { blocks } = draw(startPrompt(cakes).now.choices, FRAMES.wide)
    expect(blocks.map(({ key, isOut }) => [key, isOut])).toEqual([
      ['-0', false],
      ['instructions-0', false],
      ['record-0', false],
      ['history-0', false],
      ['history-1', true],
      ['tools-0', true],
      ['prices-0', true],
      ['prices-1', true],
    ])
    expect(blocks.every(({ letter }) => letter !== null)).toBe(true)
  })

  it('names a block only where the name fits', () => {
    const names = (frame: Frame) =>
      draw(startPrompt(cakes).now.choices, frame).blocks.map(({ name }) =>
        name.join(' '),
      )
    expect(names(FRAMES.narrow).join('')).toBe('')
    expect(names(FRAMES.wide)).toContain('Ficha de la clienta')
    expect(names(FRAMES.wide)).not.toContain('Instrucciones de la pastelería')
  })

  it('shrinks the scale before it takes too many rows', () => {
    const parts = [
      { id: '', letter: 'A', label: 'A', tokens: 5 },
      { id: 'big', letter: 'B', label: 'B', tokens: 20_000 },
    ]
    const { blocks, height } = drawWindow(window, parts, 20_005, FRAMES.narrow)
    const rows = new Set(blocks.map(({ y }) => y))
    expect(rows.size).toBe(1 + MAX_OUT_ROWS)
    for (const { y, height: tall } of blocks)
      expect(y + tall).toBeLessThanOrEqual(height)
    expect(blocks[0]?.width).toBeLessThan(LETTER_WIDTH)
    expect(blocks[0]?.letter).toBeNull()
  })
})

describe('describeWindow', () => {
  it('says what is in it and what is left', () => {
    const parts = listParts(cakes, startPrompt(cakes).now.choices, 'en')
    const { status, isOver, picture } = describeWindow(
      windowOf(cakes),
      parts,
      'en',
    )
    expect([status, isOver]).toEqual(['1,470 too many', true])
    expect(picture).toContain(
      'leaves 800 for the request, which has 2,270: The cust',
    )
    expect(picture).toContain('Prices, 900. 1,470 too many.')
  })
})

describe('threads', () => {
  const place = (x: number, y: number): Place => ({ x, y, width: 24 })

  it('cross from one column to the other', () => {
    expect(threadPath(place(300, 50), place(400, 20), 0)).toBe(
      'M324 50C362 50 362 20 400 20',
    )
  })

  it('go down a lane of their own on a phone, inside the drawing', () => {
    const paths = [0, 1, 2].map((lane) =>
      threadPath(place(12, 50), place(12, 400), lane),
    )
    expect(new Set(paths).size).toBe(3)
    for (const path of paths)
      for (const [, x] of path.matchAll(/[MQ ](\d+) \d/g))
        expect(Number(x)).toBeGreaterThanOrEqual(0)
    // The marks of other lines start at 12, and a thread is 2 wide.
    const last = LANES.first + (LANES.count - 1) * LANES.step
    expect(last + 1).toBeLessThan(12 - 2)
  })

  it.each(samples)('end at a piece that is in the stack: %s', (_, spec) => {
    const places = {
      width: 300,
      height: 600,
      pieces: Object.fromEntries(
        spec.pieces.map(({ id }, index) => [id, place(12, 50 * index)]),
      ),
      lines: Object.fromEntries(
        spec.lines.map(({ id }, index) => [id, place(12, 400 + 50 * index)]),
      ),
    }
    for (const choices of everyChoice(spec)) {
      const lines = viewAnswer(spec, send(spec, choices), 'es')
      const threads = drawThreads(lines, spec.pieces, places)
      const ties = (lines ?? []).flatMap(({ id, from }) =>
        from.map((piece) => `${piece}-${id}`),
      )
      const tied = threads.map(({ key }) => key.replace(/-\w+$/, ''))
      expect(tied.toSorted()).toEqual(ties.toSorted())
      // A dotted thread behind a full one does not show through it.
      const marks = threads.map(({ mark }) => mark)
      expect(marks.lastIndexOf('gap')).toBeLessThan(
        marks.filter((mark) => mark === 'gap').length,
      )
    }
  })

  it('take one lane for each piece, the first one outside', () => {
    const lines = viewAnswer(
      notice,
      send(notice, { context: 'on', example: 'on' }),
      'es',
    )
    const places = {
      width: 300,
      height: 600,
      pieces: { context: place(12, 50), example: place(12, 100) },
      lines: { header: place(12, 400) },
    }
    const lanes = drawThreads(lines, notice.pieces, places).map(({ path }) =>
      Number(path.match(/Q(\d+)/)?.[1]),
    )
    expect(lanes).toEqual([LANES.first, LANES.first + LANES.step])
  })

  it('take the truth of an invented line to it as a given one', () => {
    const lines = viewAnswer(notice, send(notice, { context: 'on' }), 'es')
    const places = {
      width: 300,
      height: 600,
      pieces: { context: place(12, 50) },
      lines: { parking: place(12, 400) },
    }
    expect(
      drawThreads(lines, notice.pieces, places).map(({ key, mark }) => [
        key,
        mark,
      ]),
    ).toEqual([['context-parking-given', 'given']])
  })

  it('wait until the page says where things are', () => {
    const lines = viewAnswer(notice, send(notice, { context: 'on' }), 'es')
    expect(drawThreads(lines, notice.pieces, null)).toEqual([])
  })
})
