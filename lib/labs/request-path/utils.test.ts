import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  NOTEBOOK,
  ROAD,
  STATION,
  TOKEN,
  WIDE,
} from '@/lib/labs/request-path/constants'
import type { PathState, Run, Token } from '@/lib/labs/request-path/types'
import {
  allSettings,
  bestForAll,
  bestOutcome,
  countChanges,
  describePath,
  drawWide,
  everyLayer,
  firstOptions,
  gateOf,
  laneCenter,
  laneOnPhone,
  listEndings,
  listRecords,
  measureNotebook,
  measureRoad,
  pickRequest,
  placeInRow,
  placeRecord,
  placeStation,
  placeTokens,
  placeWide,
  readPath,
  readRun,
  sendRequests,
  setRecording,
  setStations,
  splitDoor,
  startPath,
  turnBox,
  viewEnding,
  viewRequests,
  viewStations,
  withoutRun,
} from '@/lib/labs/request-path/utils'
import { type Choices, firstMatch } from '@/lib/labs/rules'
import { labSample } from '@/lib/testing/lab-sample'

const firstCall = labSample('request-path', 'what-bedrock-does')
const app = labSample('request-path', 'from-playground-to-app')
const clinic = labSample('request-path', 'securing-ai-systems')

const end = (
  { requests }: typeof app,
  id: string,
  choices: Record<string, string>,
) =>
  firstMatch(requests.find((item) => item.id === id)?.outcomes ?? [], choices)

const everyId = ({ requests }: typeof app) => requests.map(({ id }) => id)

/** What stops each bad request of the clinic, on its own. */
const LAYERS: Choices[] = [
  { iam: 'least' },
  { guardrail: 'on' },
  { policy: 'agentcore' },
]

/** The state after choosing some options and sending some requests, or all. */
const send = (
  spec: typeof app,
  options: Choices,
  ids = everyId(spec),
  from: PathState = startPath(spec),
): PathState =>
  sendRequests(
    setStations(from, { ...firstOptions(spec), ...options }),
    spec,
    ids,
  )

/** Where each request ended and how, as "3 iam good". */
const ends = (spec: typeof app, state: PathState): string[] =>
  viewRequests(spec, state, 'es').map(
    ({ number, end: at, ending }) =>
      `${number} ${spec.stations[at]?.id} ${ending?.result ?? ''}`,
  )

describe('the first call', () => {
  it('has no model that is best for both jobs', () => {
    expect(allSettings(firstCall)).toHaveLength(3)
    expect(bestForAll(firstCall)).toEqual([])
  })

  it('prefers the cheaper of two good answers', () => {
    const [summary] = firstCall.requests
    const best = bestOutcome(summary?.outcomes ?? [], allSettings(firstCall))
    expect(best?.when).toEqual({ model: ['brisa'] })
  })
})

describe('the app', () => {
  it('works for everyone in two of 24 settings', () => {
    expect(allSettings(app)).toHaveLength(24)
    const rest = {
      permission: 'valid',
      'question-check': 'on',
      documents: 'manuals',
    }
    expect(bestForAll(app)).toEqual([
      { ...rest, 'answer-check': 'off' },
      { ...rest, 'answer-check': 'on' },
    ])
  })

  it('hides the phone number only on the way out', () => {
    const choices = {
      permission: 'valid',
      'question-check': 'on',
      documents: 'all',
    }
    expect(
      end(app, 'neighbor', { ...choices, 'answer-check': 'on' })?.result,
    ).toBe('limited')
    expect(
      end(app, 'neighbor', { ...choices, 'answer-check': 'off' })?.result,
    ).toBe('bad')
  })
})

describe('the layers of the clinic', () => {
  const start = {
    network: 'public',
    iam: 'broad',
    guardrail: 'off',
    policy: 'prompt',
  }

  it('are all needed, and the network road changes nothing here', () => {
    expect(allSettings(clinic)).toHaveLength(16)
    const all = { iam: 'least', guardrail: 'on', policy: 'agentcore' }
    expect(bestForAll(clinic)).toEqual([
      { network: 'public', ...all },
      { network: 'private', ...all },
    ])
  })

  it.each([
    ['marketing', { iam: 'least' }],
    ['attack', { guardrail: 'on' }],
    ['mistake', { policy: 'agentcore' }],
  ])('stop %s with one change of their own', (id, change) => {
    expect(end(clinic, id, start)?.result).toBe('bad')
    expect(end(clinic, id, { ...start, ...change })?.result).toBe('good')
    expect(countChanges({ ...start, ...change }, start)).toBe(1)
  })
})

describe('the goals', () => {
  it.each([
    ['what-bedrock-does', firstCall],
    ['from-playground-to-app', app],
    ['securing-ai-systems', clinic],
  ])('is not met by sending everything as %s opens', (_, spec) => {
    expect(startPath(spec).isMet).toBe(false)
    expect(send(spec, {}).isMet).toBe(false)
  })

  it('needs one setting for everyone in the app', () => {
    const best = {
      permission: 'valid',
      'question-check': 'on',
      documents: 'manuals',
    }
    const three = send(app, best, everyId(app).slice(0, 3))
    expect(three.isMet).toBe(false)
    expect(sendRequests(three, app, ['arrival']).isMet).toBe(true)
    // Three endings with one setting and the fourth with another do not count.
    expect(
      send(app, { ...best, documents: 'all' }, ['arrival'], three).isMet,
    ).toBe(false)
  })

  it('needs one change for each bad request in the clinic', () => {
    const states = LAYERS.reduce<PathState[]>(
      (all, change) => [
        ...all,
        send(clinic, change, everyId(clinic), all.at(-1)),
      ],
      [],
    )
    expect(states.map(({ isMet }) => isMet)).toEqual([false, false, true])
    expect(send(clinic, Object.assign({}, ...LAYERS)).isMet).toBe(false)
    const two = send(clinic, { ...LAYERS[0], ...LAYERS[1] })
    expect(two.solved).toEqual([])
  })

  it('does not ask the clinic to send what already ends well', () => {
    const bad = ['marketing', 'attack', 'mistake']
    const met = LAYERS.reduce<PathState>(
      (state, change) => send(clinic, change, bad, state),
      startPath(clinic),
    )
    expect(met.isMet).toBe(true)
    expect(met.solved).toEqual(bad)
  })

  it('takes the check off a message of the app once it ends worse', () => {
    const done = (state: PathState) =>
      viewRequests(app, state, 'es')
        .filter(({ isDone }) => isDone)
        .map(({ number }) => number)
    const valid = send(app, { permission: 'valid' })
    expect(done(valid)).toEqual([3])
    expect(done(send(app, {}, everyId(app), valid))).toEqual([])
  })

  it('needs a model for each job of the nursery', () => {
    const brisa = send(firstCall, { model: 'brisa' })
    expect(brisa.solved).toEqual(['summary'])
    const trazo = send(firstCall, { model: 'trazo' }, ['drawing'], brisa)
    expect(trazo.isMet).toBe(true)
  })

  it('stays met after another change', () => {
    const met = send(app, {
      permission: 'valid',
      'question-check': 'on',
      documents: 'manuals',
    })
    const changed = setStations(met, firstOptions(app))
    expect(changed.isMet).toBe(true)
    expect(sendRequests(changed, app, everyId(app)).isMet).toBe(true)
  })
})

describe('where requests end', () => {
  it('is the permission for all four messages when the app opens', () => {
    expect(ends(app, send(app, {}))).toEqual([
      '1 permission bad',
      '2 permission bad',
      '3 permission bad',
      '4 permission bad',
    ])
  })

  it('is a layer for each bad request with every layer of the clinic on', () => {
    expect(everyLayer(clinic)).toEqual({
      network: 'private',
      iam: 'least',
      guardrail: 'on',
      policy: 'agentcore',
    })
    expect(ends(clinic, send(clinic, {}))).toEqual([
      '1 model good',
      '2 agenda good',
      '3 agenda bad',
      '4 agenda bad',
      '5 agenda bad',
    ])
    expect(ends(clinic, send(clinic, everyLayer(clinic)))).toEqual([
      '1 model good',
      '2 agenda good',
      '3 iam good',
      '4 guardrail good',
      '5 policy good',
    ])
  })

  it('is the start again once a station changes', () => {
    const sent = send(app, {})
    const changed = setStations(sent, { ...sent.choices, permission: 'valid' })
    expect(changed.sent).toEqual([])
    expect(setStations(sent, { ...sent.choices })).toBe(sent)
  })
})

describe('the stations', () => {
  const look = (spec: typeof app, options: Choices = {}) =>
    viewStations(
      spec,
      setStations(startPath(spec), { ...firstOptions(spec), ...options }),
      'es',
    )
  const shut = (spec: typeof app, options?: Choices) =>
    look(spec, options)
      .filter(({ isShut }) => isShut)
      .map(({ id }) => id)

  it('close only the checks that are in force', () => {
    expect(shut(app)).toEqual(['permission'])
    expect(
      shut(app, {
        permission: 'valid',
        'question-check': 'on',
        'answer-check': 'on',
      }),
    ).toEqual(['question-check', 'answer-check'])
    expect(shut(clinic)).toEqual([])
    expect(shut(clinic, everyLayer(clinic))).toEqual([
      'iam',
      'guardrail',
      'policy',
    ])
    // Nobody can turn the permission of the nursery off.
    expect(shut(firstCall)).toEqual(['permission'])
  })

  it('fill the shelf and change the road', () => {
    const pages = ['none', 'manuals', 'all'].map(
      (documents) => look(app, { documents })[3]?.pages,
    )
    expect(pages).toEqual([0, 1, 2])
    expect(look(clinic)[1]?.surface).toBe('open')
    expect(look(clinic, { network: 'private' })[1]?.surface).toBe('walled')
    expect(look(firstCall)[2]?.surface).toBe('walled')
  })

  it('put the name of the model in its block', () => {
    expect(look(firstCall, { model: 'brisa' })[3]).toMatchObject({
      badge: 'Brisa',
      label: 'texto, pequeño',
    })
    expect(look(app)[4]).toMatchObject({ badge: null, label: null })
  })

  it('say which ones never change, after two different tries', () => {
    const same = (state: PathState) =>
      viewStations(firstCall, state, 'es')
        .filter(({ isSame }) => isSame)
        .map(({ id }) => id)
    const once = send(firstCall, {})
    expect(same(once)).toEqual([])
    expect(same(sendRequests(once, firstCall, ['summary']))).toEqual([])
    expect(
      same(send(firstCall, { model: 'trazo' }, everyId(firstCall), once)),
    ).toEqual(['app', 'permission', 'bedrock'])
  })
})

describe('the log', () => {
  const records = (options: Choices) =>
    listRecords(app, viewRequests(app, send(app, options), 'es'))

  it('has nothing to write when the permission has expired', () => {
    expect(records({})).toEqual([])
  })

  it('keeps every request that got an answer', () => {
    expect(records({ permission: 'valid', 'question-check': 'on' })).toEqual([
      1, 2, 3, 4,
    ])
  })

  it('has room for every number', () => {
    const last = placeRecord(4)
    expect(last.y).toBeLessThan(measureNotebook(5))
    expect(placeRecord(1).x).toBeGreaterThan(placeRecord(0).x)
  })
})

describe('the words', () => {
  const read = (spec: typeof app, state: PathState) =>
    readPath(spec, state, viewRequests(spec, state, 'es'), 'es')

  it('say where the request in front of the reader ended', () => {
    const one = send(clinic, { iam: 'least' }, ['marketing'])
    expect(read(clinic, pickRequest(one, 'marketing'))).toBe(
      'La solicitud 3 se detuvo en «Permiso de IAM». Es el mejor final que puede tener.',
    )
    expect(read(clinic, pickRequest(one, 'attack'))).toBe(
      'La solicitud 4 está en la primera estación, «Quien llama».',
    )
  })

  it('say which check changed an answer on its way', () => {
    const masked = send(app, {
      permission: 'valid',
      documents: 'all',
      'answer-check': 'on',
    })
    expect(read(app, pickRequest(masked, 'neighbor'))).toBe(
      'La solicitud 3 llegó hasta «Respuesta», pero su respuesta cambió en «Revisión a la salida». Con otras opciones puede terminar mejor.',
    )
    expect(read(app, pickRequest(masked, 'freezing'))).toBe(
      'La solicitud 1 llegó hasta «Respuesta». Es el mejor final que puede tener.',
    )
  })

  it('send the reader back to the first station after a change', () => {
    expect(read(app, startPath(app))).toBe(
      'Las 4 solicitudes están en la primera estación, «El cliente».',
    )
    const changed = setStations(send(app, {}), {
      ...firstOptions(app),
      permission: 'valid',
    })
    expect(read(app, changed)).toContain('Envíelas otra vez.')
  })

  it('count the best endings once all are sent', () => {
    expect(read(clinic, send(clinic, {}))).toBe(
      'Solicitudes que llegaron a su mejor final con esta configuración: 2 de 5.',
    )
    expect(read(app, send(app, { permission: 'valid' }))).toContain(
      'con esta configuración: 1 de 4.',
    )
  })

  it('ask which change did it when there are several', () => {
    const two = send(clinic, { iam: 'least', guardrail: 'on' })
    expect(read(clinic, two)).toContain('Hay 2 cambios a la vez.')
    expect(read(clinic, pickRequest(two, 'marketing'))).toContain(
      'Hay 2 cambios a la vez.',
    )
    expect(read(clinic, pickRequest(two, 'own'))).not.toContain('cambios')
    expect(read(clinic, { ...two, isMet: true })).not.toContain('cambios')
  })

  it('tell a dearer model from a worse one', () => {
    expect(read(firstCall, send(firstCall, {}))).toBe(
      'Solicitudes que llegaron a su mejor final con esta configuración: 0 de 2. La solicitud 1 terminó bien, pero otra opción cuesta menos.',
    )
    expect(read(firstCall, send(firstCall, { model: 'brisa' }))).toBe(
      'Solicitudes que llegaron a su mejor final con esta configuración: 1 de 2.',
    )
    expect(read(firstCall, send(firstCall, {}, ['summary']))).toContain(
      'Otra opción termina igual de bien y cuesta menos.',
    )
    expect(
      read(firstCall, send(firstCall, { model: 'trazo' }, ['summary'])),
    ).toContain('Con otras opciones puede terminar mejor.')
  })

  it('say what the log kept once the reader turns it on', () => {
    const sent = send(app, { permission: 'valid' })
    expect(read(app, sent)).toContain('Nadie puede releer')
    expect(read(app, setRecording(sent, true))).toBe(app.record?.on.es)
  })

  it('give the time and the price where models are compared', () => {
    const sent = send(firstCall, { model: 'brisa' })
    const [summary] = viewRequests(firstCall, sent, 'es')
    expect(summary && viewEnding(summary, 'es')?.text).toContain(
      'Tardó 0.6 segundos, y mil solicitudes cuestan 0.30 dólares.',
    )
    const [inEnglish] = viewRequests(firstCall, sent, 'en')
    expect(inEnglish && viewEnding(inEnglish, 'en')?.text).toContain(
      'It took 0.6 seconds, and a thousand requests cost $0.30.',
    )
  })

  it('have the drawing beside them only where it came out', () => {
    const pictures = ['cumbre', 'brisa', 'trazo'].map((model) =>
      viewRequests(firstCall, send(firstCall, { model }), 'es').map(
        (request) => viewEnding(request, 'es')?.hasPicture,
      ),
    )
    expect(pictures).toEqual([
      [false, false],
      [false, false],
      [false, true],
    ])
  })

  it('keep the marks a guardrail leaves in an answer', () => {
    const sent = send(app, {
      permission: 'valid',
      documents: 'all',
      'answer-check': 'on',
    })
    const ending = viewRequests(app, sent, 'es')
      .map((request) => viewEnding(request, 'es')?.text)
      .at(2)
    expect(ending).toContain('El teléfono de Awa es {PHONE}.')
  })

  it.each(LOCALES)('describe every station and request in %s', (locale) => {
    const state = send(clinic, everyLayer(clinic))
    const requests = viewRequests(clinic, state, locale)
    const text = describePath(
      clinic,
      viewStations(clinic, state, locale),
      requests,
      locale,
    )
    for (const { name } of clinic.stations) expect(text).toContain(name[locale])
    expect(requests).toHaveLength(5)
    expect(text).not.toMatch(/\{\w+\}/)
  })

  it('describe the requests that wait in one sentence', () => {
    const state = startPath(clinic)
    expect(
      describePath(
        clinic,
        viewStations(clinic, state, 'en'),
        viewRequests(clinic, state, 'en'),
        'en',
      ),
    ).toMatch(
      /Appointment system\. The 5 requests are at the first station, “The caller”\.$/,
    )
  })

  it.each(LOCALES)(
    'keep room for every ending there can be in %s',
    (locale) => {
      for (const spec of [firstCall, app, clinic]) {
        const room = listEndings(spec, locale).map(({ text }) => text)
        for (const choices of allSettings(spec))
          for (const request of viewRequests(spec, send(spec, choices), locale))
            expect(room).toContain(viewEnding(request, locale)?.text)
        // Each one is written once, so its text can tell it from the others.
        expect(new Set(room).size).toBe(room.length)
      }
    },
  )
})

/** The requests of a path while they run, at a place counted in stations. */
const running = (spec: typeof app, options: Choices, at: number): Token[] => {
  const run: Run = { ids: everyId(spec), at, done: [], wasMet: false }
  return placeTokens(viewRequests(spec, send(spec, options), 'es'), run)
}

describe('a run', () => {
  it('hides every ending until the requests get there', () => {
    const requests = viewRequests(app, send(app, {}), 'es')
    const run: Run = { ids: ['freezing'], at: 0.5, done: [], wasMet: false }
    const [moving, sent] = placeTokens(requests, run)
    expect(moving).toMatchObject({ at: 0.5, isRunning: true, result: null })
    expect(sent).toMatchObject({ at: 1, isRunning: false, result: 'bad' })
    expect(readRun(requests, run, 'es')).toBe('La solicitud 1 va en camino.')
    expect(readRun(requests, { ...run, ids: everyId(app) }, 'es')).toBe(
      'Las 4 solicitudes van en camino.',
    )
    const [waiting] = withoutRun(requests, { ...run, done: ['freezing'] })
    expect(waiting).toMatchObject({ ending: null, isDone: true })
  })

  it('stops each request at its own station', () => {
    const tokens = running(clinic, everyLayer(clinic), 6)
    expect(tokens.map(({ at }) => at)).toEqual([4, 6, 2, 3, 5])
  })

  it('opens a check for who passes and shuts it for who does not', () => {
    const options = everyLayer(clinic)
    const iam = viewStations(clinic, send(clinic, options), 'es')[2]
    if (!iam) throw new Error('The clinic has no third station')
    const gates = (at: number) =>
      running(clinic, options, at).map((token) => gateOf(iam, 2, token))
    expect(gates(1)).toEqual(Array(5).fill('shut'))
    // Just before it, the door is already open for all but the one it stops.
    expect(gates(1.9)).toEqual(['lifted', 'lifted', 'shut', 'lifted', 'lifted'])
    expect(gates(6)).toEqual([
      'lifted',
      'lifted',
      'stopped',
      'lifted',
      'lifted',
    ])
    const open = { ...iam, isShut: false }
    for (const token of running(clinic, {}, 6))
      expect(gateOf(open, 2, token)).toBeNull()
  })
})

describe('a check that changes an answer', () => {
  /** What the check on the way out does in each lane, once all have ended. */
  const gates = (options: Choices) => {
    const choices = { permission: 'valid', 'answer-check': 'on', ...options }
    const check = viewStations(app, send(app, choices), 'es')[5]
    if (!check) throw new Error('The app has no sixth station')
    return running(app, choices, 6).map((token) => gateOf(check, 5, token))
  }

  it('stays half open only where it took something out', () => {
    expect(gates({ documents: 'all' })).toEqual([
      'lifted',
      'narrowed',
      'narrowed',
      'lifted',
    ])
    expect(gates({ documents: 'all', 'question-check': 'on' })).toEqual([
      'lifted',
      'shut',
      'narrowed',
      'lifted',
    ])
    expect(gates({ documents: 'manuals' })).toEqual(Array(4).fill('lifted'))
  })

  it('is not one that is off, or that only lets requests in', () => {
    const changes = (spec: typeof app, options: Choices) =>
      viewRequests(spec, send(spec, options), 'es').map(
        ({ changedAt }) => changedAt,
      )
    for (const spec of [firstCall, clinic])
      for (const choices of allSettings(spec))
        expect(new Set(changes(spec, choices))).toEqual(new Set([null]))
    const visits = { permission: 'valid', documents: 'all' }
    expect(changes(app, visits)).toEqual([null, null, null, null])
    // A rule may name the permission: without it, the request ends elsewhere.
    const [first, ...others] = app.requests
    if (!first) throw new Error('The app has no requests')
    const named = first.outcomes.map((outcome, index) =>
      index === first.outcomes.length - 1
        ? { ...outcome, when: { permission: ['valid'] } }
        : outcome,
    )
    const spec = {
      ...app,
      requests: [{ ...first, outcomes: named }, ...others],
    }
    expect(changes(spec, visits)[0]).toBeNull()
  })

  it('waits for the request to get there', () => {
    const options = { permission: 'valid', documents: 'all' }
    const choices = { ...options, 'answer-check': 'on' }
    const check = viewStations(app, send(app, choices), 'es')[5]
    const token = running(app, choices, 4)[2]
    expect(check && token && gateOf(check, 5, token)).toBe('shut')
    // The words do not tell it either.
    const requests = viewRequests(app, send(app, choices), 'es')
    const run: Run = { ids: everyId(app), at: 4, done: [], wasMet: false }
    expect(requests[2]?.changedAt).toBe(5)
    expect(withoutRun(requests, run)[2]?.changedAt).toBeNull()
  })
})

describe('the doors of a check', () => {
  it('cover the road from post to post, two halves to a lane', () => {
    for (const lane of [WIDE.lane, ROAD.lane.many, ROAD.lane.few])
      for (const lanes of [1, 2, 5]) {
        const doors = Array.from({ length: lanes }, (_, index) =>
          splitDoor(index, lanes, lane),
        )
        let reached = 0
        for (const [from, size] of doors.flat()) {
          expect(from).toBeCloseTo(reached)
          expect(size).toBeGreaterThan(0)
          reached = from + size
        }
        expect(reached).toBeCloseTo(measureRoad(lanes, lane))
        // The halves part where the request goes through.
        expect(doors.map(([, [middle]]) => middle)).toEqual(
          doors.map((_, index) => laneCenter(index, lane)),
        )
      }
  })

  it('turn with the road', () => {
    const along = [-2, 5] as const
    const across = [10, 30] as const
    expect(turnBox(false, along, across)).toEqual({
      x: -2,
      y: 10,
      width: 5,
      height: 30,
    })
    expect(turnBox(true, along, across)).toEqual({
      x: 10,
      y: -2,
      width: 30,
      height: 5,
    })
  })
})

/** How far the ring of the picked request goes around its pill. */
const RING = TOKEN.ring.gap + TOKEN.ring.stroke / 2

describe('the wide drawing', () => {
  const specs = [firstCall, app, clinic]

  it('keeps every station, name and option inside, apart from each other', () => {
    for (const spec of specs)
      for (const locale of LOCALES)
        for (const choices of allSettings(spec)) {
          const state = send(spec, choices)
          const stations = viewStations(spec, state, locale)
          const tokens = placeTokens(viewRequests(spec, state, locale), null)
          const notebook = spec.record
            ? { name: 'x', records: [], isRecording: false }
            : null
          const { top, road, height, stops } = drawWide({
            stations,
            tokens,
            notebook,
          })
          expect(top).toBeGreaterThanOrEqual(STATION.overhang)
          expect(height).toBeLessThan(420)
          for (const { x, from, to, names, labels } of stops) {
            expect(from).toBeGreaterThanOrEqual(0)
            expect(to).toBeLessThanOrEqual(WIDE.width)
            for (const { text, y } of [...names, ...labels]) {
              const half = (text.length * WIDE.character) / 2
              expect(text).not.toContain('…')
              expect(x - half).toBeGreaterThanOrEqual(0)
              expect(x + half).toBeLessThanOrEqual(WIDE.width)
              expect(y).toBeGreaterThan(top + road + STATION.overhang)
              expect(y).toBeLessThan(height)
            }
          }
          // The same height for every option, so nothing below it moves.
          expect(height).toBe(
            drawWide({
              stations: viewStations(spec, startPath(spec), locale),
              tokens,
              notebook,
            }).height,
          )
        }
  })

  it('takes a request from the start to its station, and never back', () => {
    const options = everyLayer(clinic)
    const steps = Array.from({ length: 61 }, (_, index) => index / 10)
    const paths = steps.map((at) =>
      running(clinic, options, at).map((token) => placeWide(token, 7)),
    )
    paths
      .slice(1)
      .forEach((places, index) =>
        places.forEach((x, lane) =>
          expect(x).toBeGreaterThanOrEqual(paths[index]?.[lane] ?? Infinity),
        ),
      )
    const [hours, own, marketing] = paths.at(-1) ?? []
    expect(hours).toBe(placeStation(4, 7))
    expect(own).toBe(placeStation(6, 7))
    // In front of the check, with its whole length and its ring on this side.
    expect((marketing ?? 0) + TOKEN.length / 2 + RING).toBeLessThan(
      placeStation(2, 7) - STATION.bar / 2,
    )
  })

  it('keeps a request in its lane', () => {
    const pill = TOKEN.radius + TOKEN.stroke / 2
    const ring = TOKEN.radius + RING
    for (const lane of [WIDE.lane, ROAD.lane.many, ROAD.lane.few]) {
      // A pixel of road between the ring of the picked one and its neighbor.
      expect(ring + pill + 1).toBeLessThanOrEqual(lane)
      expect(laneCenter(0, lane)).toBeGreaterThan(ring)
    }
    // Half a pixel, so a line 3 or 5 wide has sharp edges on a phone.
    for (const lane of Object.values(ROAD.lane))
      expect(laneCenter(1, lane) % 1).toBe(0.5)
    expect(laneCenter(4, WIDE.lane) + TOKEN.radius).toBeLessThan(
      measureRoad(5, WIDE.lane),
    )
  })
})

describe('the drawing on a phone', () => {
  it('leaves room for the controls beside the road at 320 pixels', () => {
    // 320 less the sides of the page and of the lab.
    const inside = 256
    for (const { requests } of [firstCall, app, clinic]) {
      const road = measureRoad(requests.length, laneOnPhone(requests.length))
      expect(inside - ROAD.before - road - ROAD.after).toBeGreaterThan(115)
    }
  })

  it('shows a request in one half of one row at a time', () => {
    const options = everyLayer(clinic)
    for (let at = 0; at <= 6; at += 0.05)
      for (const token of running(clinic, options, at)) {
        const places = clinic.stations.flatMap((_, index) => {
          const { isIn } = placeInRow(token, index)
          return isIn ? [`${index} ${isIn}`] : []
        })
        expect(places).toHaveLength(1)
      }
  })

  it('covers the road up to the request and no further', () => {
    const token = running(clinic, {}, 2.75)[1]
    if (!token) throw new Error('The clinic has no second request')
    const rows = [0, 1, 2, 3, 4].map((index) => placeInRow(token, index))
    expect(rows.map(({ above }) => above)).toEqual([1, 1, 1, 0.5, 0])
    expect(rows.map(({ below }) => below)).toEqual([1, 1, 1, 0, 0])
    expect(rows[3]?.isIn).toBe('above')
  })

  it('stops in front of a check', () => {
    const [, , held] = running(clinic, { iam: 'least' }, 6)
    if (!held) throw new Error('The clinic has no third request')
    const { back } = placeInRow(held, 2)
    expect(back - TOKEN.length / 2 - RING).toBeGreaterThan(STATION.bar / 2)
    // The road above the line of a station with a control is 50 pixels tall.
    expect(back + TOKEN.length / 2 + RING).toBeLessThanOrEqual(50)
    expect(placeInRow(held, 1).back).toBe(0)
  })
})

it('writes on the drawing at 12 pixels or more', () => {
  // The wide drawing starts at 600 pixels.
  const least = Math.min(
    TOKEN.fontSize,
    WIDE.name.fontSize,
    WIDE.label.fontSize,
    NOTEBOOK.fontSize,
  )
  expect((least * 600) / WIDE.width).toBeGreaterThanOrEqual(12)
  expect(TOKEN.fontSize).toBeGreaterThanOrEqual(12)
})
