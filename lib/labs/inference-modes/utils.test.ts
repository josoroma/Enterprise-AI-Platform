import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  CLOSER,
  INFERENCE_MODES_TEXT,
  MARK,
  MODES,
  RULES,
  STRIP,
  WEDGES,
} from '@/lib/labs/inference-modes/constants'
import { inferenceModesIssues } from '@/lib/labs/inference-modes/issues'
import type { DayState, Mode } from '@/lib/labs/inference-modes/types'
import {
  bestMode,
  chooseJob,
  chooseMode,
  drawMachine,
  drawRequests,
  placeLimit,
  placePart,
  placeRequest,
  placeTime,
  runDay,
  sayClock,
  sayDuration,
  startDay,
  viewDay,
  wedgePath,
} from '@/lib/labs/inference-modes/utils'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

const spec = labSample('inference-modes', 'running-a-model')
const { jobs, limits } = spec

const jobOf = (id: string) => {
  const job = jobs.find((item) => item.id === id)
  if (!job) throw new Error(`No job ${id}`)
  return job
}
const day = (id: string, mode: Mode) => runDay(jobOf(id), mode, limits)
const minutes = (id: string) =>
  MODES.map((mode) => Math.round(day(id, mode).cost / 60))

/** With ordinary spaces, as a reader would type it. */
const plain = (text: string) => text.replaceAll('\u00a0', ' ')

/** Tries some ways in a job, starting from nothing. */
const after = (jobId: string, ...modes: Mode[]): DayState =>
  modes.reduce(chooseMode, chooseJob(startDay(spec), jobId))

describe('runDay', () => {
  it('makes the app wait for a cold start in serverless', () => {
    expect(day('app', 'real-time').wait).toBeCloseTo(0.4, 3)
    expect(day('app', 'serverless').wait).toBeCloseTo(5.4, 3)
    expect(day('app', 'serverless').verdict).toBe('too-late')
  })

  it('starts cold only after a quiet stretch', () => {
    // The second request comes a minute later, and the third after twenty.
    const job = { ...jobOf('app'), arrivals: [60, 61, 81] }
    const lengths = runDay(job, 'serverless', limits).on.map(
      ({ from, to }) => to - from,
    )
    expect(lengths.map((length) => Number(length.toFixed(1)))).toEqual([
      5.4, 0.4, 5.4,
    ])
  })

  it('refuses a job over one of the two limits, and takes one at both', () => {
    const limit = limits.serverless
    if (!limit) throw new Error('The sample has no limit for serverless')
    const verdict = (change: Partial<typeof limit>) =>
      runDay(
        { ...jobOf('party'), patience: 600, ...limit, ...change },
        'serverless',
        limits,
      ).verdict
    expect(verdict({})).toBe('works')
    expect(verdict({ megabytes: limit.megabytes + 1 })).toBe('too-big')
    expect(verdict({ seconds: limit.seconds + 1 })).toBe('too-big')
  })

  it('is in time when the wait is all that the job accepts', () => {
    const verdict = (patience: number) =>
      runDay({ ...jobOf('party'), patience }, 'serverless', limits).verdict
    expect(verdict(7)).toBe('works')
    expect(verdict(6)).toBe('too-late')
  })

  it('costs least in batch for the order of the night', () => {
    expect(minutes('order')).toEqual([1440, 60, 40, 25])
  })

  it('charges three short questions a fraction of a whole day', () => {
    expect(day('party', 'serverless').wait).toBe(7)
    expect(minutes('party').slice(0, 2)).toEqual([1440, 1])
  })

  it('only takes the video where it fits', () => {
    expect(MODES.map((mode) => day('video', mode).verdict)).toEqual([
      'too-big',
      'too-big',
      'works',
      expect.any(String),
    ])
    expect(day('video', 'asynchronous').wait).toBe(1500)
  })

  it('keeps each stretch of the machine in order, and works while it is on', () => {
    for (const { id } of jobs)
      for (const mode of MODES) {
        const { on, work, starts } = day(id, mode)
        for (const { from, to } of on) expect(to).toBeGreaterThan(from)
        for (const { from, to } of [...work, ...starts])
          expect(
            on.some((span) => span.from <= from && to <= span.to),
            `${id}, ${mode}`,
          ).toBe(true)
      }
  })

  it('tells the time a machine works from the time it is only on', () => {
    const seconds = (id: string, mode: Mode) => {
      const { on, starts, work } = day(id, mode)
      return [on, starts, work].map((spans) =>
        Math.round(spans.reduce((sum, { from, to }) => sum + to - from, 0)),
      )
    }
    // The 40 shops of the night: 20 minutes of work, whoever does it.
    expect(seconds('order', 'real-time')).toEqual([RULES.day, 0, 1200])
    expect(seconds('order', 'asynchronous')).toEqual([2400, 300, 1200])
    expect(seconds('order', 'batch')).toEqual([1500, 300, 1200])
    // 720 answers of 0.4 seconds are less than 5 minutes of a whole day.
    expect(seconds('app', 'real-time')).toEqual([RULES.day, 0, 288])
    expect(seconds('party', 'serverless')).toEqual([21, 15, 6])
    // The machine comes on three times, and each queue ends 15 minutes empty.
    expect(seconds('video', 'asynchronous')).toEqual([11_400, 900, 6000])
  })
})

describe('bestMode', () => {
  it('gives each job its own way', () => {
    expect(jobs.map((job) => [job.id, bestMode(job, limits)])).toEqual([
      ['app', 'real-time'],
      ['order', 'batch'],
      ['party', 'serverless'],
      ['video', 'asynchronous'],
    ])
  })
})

describe('the slowest request', () => {
  const parts = (id: string, mode: Mode) =>
    day(id, mode).slowest.parts.map(({ kind, seconds }) => [
      kind,
      Number(seconds.toFixed(1)),
    ])

  it('splits its wait into what happened meanwhile', () => {
    expect(parts('app', 'real-time')).toEqual([['work', 0.4]])
    expect(parts('app', 'serverless')).toEqual([
      ['start', 5],
      ['work', 0.4],
    ])
    expect(parts('order', 'batch')).toEqual([
      ['start', 300],
      ['work', 1200],
    ])
    expect(parts('video', 'asynchronous')).toEqual([
      ['start', 300],
      ['work', 1200],
    ])
    // The first video waits for the other four, from 20:00 to 22:40.
    expect(parts('video', 'batch')).toEqual([
      ['rest', 9600],
      ['start', 300],
      ['work', 6000],
    ])
  })

  it('adds up to the longest wait, in every job and way', () => {
    for (const { id } of jobs)
      for (const mode of MODES) {
        const { wait, slowest } = day(id, mode)
        const sum = slowest.parts.reduce((all, part) => all + part.seconds, 0)
        expect(sum).toBeCloseTo(wait, 6)
      }
  })

  it('is the first one when several wait as long', () => {
    expect(day('app', 'real-time').slowest.arrives).toBe(9 * 3600)
    expect(day('party', 'serverless').slowest.arrives).toBe(640 * 60)
  })
})

describe('the strip of the day', () => {
  it('puts midnight at both ends and noon in the middle', () => {
    expect(placeTime(0)).toBe(0)
    expect(placeTime(RULES.day / 2)).toBe(STRIP.width / 2)
    expect(placeTime(RULES.day)).toBe(STRIP.width)
  })

  it('draws fewer than 120 marks for the most requests a job can have', () => {
    const arrivals = Array.from({ length: 800 }, (_, index) =>
      Math.floor((index * 1440) / 800),
    )
    expect(drawRequests(arrivals).length).toBeLessThan(120)
    for (const mode of MODES) {
      const run = runDay({ ...jobOf('app'), arrivals }, mode, limits)
      expect(drawMachine(run.on).length).toBeLessThan(120)
      expect(drawMachine(run.work, STRIP.minWork).length).toBeLessThan(120)
    }
  })

  it('makes a taller mark of the requests that come together', () => {
    const [app] = drawRequests(jobOf('app').arrivals)
    const [order] = drawRequests(jobOf('order').arrivals)
    const [party] = drawRequests(jobOf('party').arrivals)
    expect(party?.height).toBe(MARK.low)
    expect(order?.height).toBe(MARK.high)
    expect(app?.height).toBeGreaterThan(MARK.low)
    expect(app?.height).toBeLessThan(MARK.high)
    expect(drawRequests(jobOf('order').arrivals)).toHaveLength(1)
  })

  it('keeps the machine on for the length the day says', () => {
    expect(drawMachine(day('order', 'real-time').on)).toEqual([
      { x: 0, width: STRIP.width },
    ])
    const [bar] = drawMachine(day('order', 'batch').on)
    expect(bar?.x).toBeCloseTo(placeTime(22 * 3600))
    expect(bar?.width).toBeCloseTo(placeTime(25 * 60))
  })

  it('blinks where the machine is on for an instant each minute', () => {
    const bars = drawMachine(day('app', 'serverless').on)
    expect(bars).toHaveLength(48)
    const lit = bars.reduce((sum, { width }) => sum + width, 0)
    const last = bars.at(-1)
    // Seen from afar, most of those 12 hours stays off.
    expect(lit).toBeLessThan(((last?.x ?? 0) - (bars[0]?.x ?? 0)) / 3)
  })

  it('cuts at midnight the work that ends the next day', () => {
    // The last video arrives at 22:40, and the batch ends at 0:25.
    const [bar] = drawMachine(day('video', 'batch').on)
    expect(day('video', 'batch').on[0]?.to).toBeGreaterThan(RULES.day)
    expect(bar?.x).toBeCloseTo(placeTime(1360 * 60))
    expect((bar?.x ?? 0) + (bar?.width ?? 0)).toBeCloseTo(STRIP.width)
  })

  it('draws the work to scale inside a machine that is on all day', () => {
    const { rows } = viewDay(spec, after('order', 'real-time'), 'es')
    const [{ bars = [], work = [] } = {}] = rows
    expect(bars).toEqual([{ x: 0, width: STRIP.width }])
    expect(work).toHaveLength(1)
    expect(work[0]?.x).toBeCloseTo(placeTime(22 * 3600))
    expect(work[0]?.width).toBeCloseTo(placeTime(20 * 60))
  })

  it('stays inside the strip, also when the work goes past midnight', () => {
    const late = { ...jobOf('party'), arrivals: [0, 1439] }
    for (const job of [...jobs, late]) {
      for (const { x, height } of drawRequests(job.arrivals)) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x + STRIP.mark).toBeLessThanOrEqual(STRIP.width)
        expect(height + 2 * STRIP.dot).toBeLessThan(STRIP.laneHeight)
      }
      for (const mode of MODES) {
        const { on, work } = runDay(job, mode, limits)
        for (const { x, width } of [
          ...drawMachine(on),
          ...drawMachine(work, STRIP.minWork),
        ]) {
          expect(x).toBeGreaterThanOrEqual(0)
          expect(width).toBeGreaterThan(0)
          expect(x + width).toBeLessThanOrEqual(STRIP.width + 1e-9)
        }
      }
    }
  })

  it('puts the dot on the mark of the request it points at', () => {
    for (const { arrivals } of jobs) {
      const [mark] = drawRequests(arrivals)
      const share = ((arrivals[0] ?? 0) * 60) / RULES.day
      expect(placeRequest(share)).toBeCloseTo((mark?.x ?? 0) + STRIP.mark / 2)
    }
    expect(placeRequest(1)).toBeLessThan(STRIP.width)
  })
})

describe.each(['narrow', 'wide'] as const)('the wedge, %s', (layout) => {
  const { width, height, from, track } = WEDGES[layout]

  it('opens from the hour of the request to the box below', () => {
    expect(wedgePath(0, layout)).toMatch(new RegExp(`^M${from} 0L`))
    const [, noon] = /^M([\d.]+) 0L/.exec(wedgePath(0.5, layout)) ?? []
    expect(Number(noon)).toBeCloseTo(from + track / 2)
  })

  it('never leaves its viewBox', () => {
    for (const share of [0, 0.375, 1, null]) {
      const numbers = wedgePath(share, layout)
        .match(/[\d.]+/g)
        ?.map(Number)
      const [x1 = -1, y1, x2 = -1, y2, x3 = -1, y3] = numbers ?? []
      for (const x of [x1, x2, x3]) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x).toBeLessThanOrEqual(width)
      }
      expect([y1, y2, y3]).toEqual([0, height, height])
    }
  })
})

describe('placePart', () => {
  const { width } = CLOSER.narrow

  it('goes from one share of the bar to another', () => {
    const bar = placePart({ from: 0.25, to: 0.75 }, width)
    expect(bar).toEqual({ x: width / 4, width: width / 2 })
  })

  it('leaves a mark when the part is too short to see', () => {
    const bar = placePart({ from: 0.5, to: 0.5001 }, width)
    expect(bar).toEqual({ x: width / 2, width: CLOSER.minPart })
  })
})

describe('placeLimit', () => {
  it('starts the words at a line in the first half', () => {
    expect(placeLimit(0.2)).toEqual({ side: 'left', inset: 0.2 })
    expect(placeLimit(0.5)).toEqual({ side: 'left', inset: 0.5 })
  })

  it('ends them at a line in the second half', () => {
    const { side, inset } = placeLimit(CLOSER.reach)
    expect(side).toBe('right')
    expect(inset).toBeCloseTo(1 - CLOSER.reach)
  })
})

describe('sayDuration', () => {
  const say = (...args: Parameters<typeof sayDuration>) =>
    plain(sayDuration(...args))

  it('keeps each number on the line of its unit', () => {
    expect(sayDuration(15_900, 'es')).toBe('4\u00a0horas y 25\u00a0minutos')
  })

  it('uses the unit a person would', () => {
    expect(say(5.4000000001, 'es')).toBe('5.4 segundos')
    expect(say(1, 'es')).toBe('1 segundo')
    expect(say(60, 'en')).toBe('60 seconds')
    expect(say(1500, 'en')).toBe('25 minutes')
    expect(say(3600, 'es')).toBe('1 hora')
    expect(say(15_900, 'es')).toBe('4 horas y 25 minutos')
    expect(say(15_900, 'en')).toBe('4 hours and 25 minutes')
  })

  it('writes the hours of a day as the settings do', () => {
    expect([0, 640, 1320].map(sayClock)).toEqual(['0:00', '10:40', '22:00'])
  })
})

describe('viewDay', () => {
  it('starts with the requests of the first job and no way tried', () => {
    const view = viewDay(spec, startDay(spec), 'es')
    expect(view.selected).toBeNull()
    expect(view.requests.label).toBe('Solicitudes: 720')
    expect(view.rows.map(({ isTried, bars }) => [isTried, bars])).toEqual(
      MODES.map(() => [false, []]),
    )
    expect(view.closer).toMatchObject({
      value: null,
      limit: 'Acepta 1\u00a0segundo',
      limitAt: CLOSER.reach,
      parts: [],
      arrivesAt: null,
    })
  })

  it('reads what decided each result', () => {
    const read = (state: DayState) => plain(viewDay(spec, state, 'es').reading)
    expect(read(after('app', 'real-time'))).toBe(
      'Hay preguntas todo el día y nadie puede esperar, así que conviene tener la máquina lista. Es la única forma de responder a tiempo: la espera más larga fue de 0.4 segundos.',
    )
    expect(read(after('app', 'serverless'))).toBe(
      'La espera más larga fue de 5.4 segundos, y este trabajo solo acepta 1 segundo.',
    )
    expect(read(after('order', 'batch'))).toBe(
      'Todos los datos están listos y nadie espera. La máquina trabaja de corrido y se apaga. Es la forma más barata de responder a tiempo: 25 minutos de máquina encendida.',
    )
    expect(read(after('order', 'real-time'))).toBe(
      'Responde a tiempo, pero la máquina estuvo encendida 24 horas y solo trabajó 20 minutos. Hay otra forma que cuesta menos.',
    )
    // Its parts add up, so the 15 minutes batch saves are in plain sight.
    expect(read(after('order', 'asynchronous'))).toBe(
      'Responde a tiempo. La máquina estuvo encendida 40 minutos: 5 minutos para arrancar, 20 minutos de trabajo y 15 minutos con la cola vacía. Hay otra forma que cuesta menos.',
    )
    expect(read(after('video', 'real-time'))).toBe(
      'Cada solicitud pesa 800 MB y tarda 20 minutos. Esta forma acepta hasta 25 MB y 60 segundos.',
    )
  })

  it('explains why 20 minutes of serverless cost more than 25 of batch', () => {
    const { reading, rows } = viewDay(
      spec,
      after('order', 'batch', 'serverless'),
      'en',
    )
    expect(RULES.serverlessPrice).toBe(3)
    expect(plain(reading)).toBe(
      'It answers in time. Together, the requests used 20 minutes of machine time, and each serverless minute costs triple. Another way costs less.',
    )
    expect(rows.map(({ cost }) => cost)).toEqual([null, '60', null, '25'])
  })

  it('keeps what was tried in each job, with the last one on screen', () => {
    const order = after('order', 'real-time', 'batch', 'real-time')
    const { rows, selected } = viewDay(spec, order, 'en')
    expect(selected).toBe('real-time')
    expect(
      rows.filter(({ isTried }) => isTried).map(({ mode }) => mode),
    ).toEqual(['real-time', 'batch'])
    expect(order.tried.order).toEqual(['batch', 'real-time'])

    const party = chooseJob(order, 'party')
    expect(viewDay(spec, party, 'en').selected).toBeNull()
    expect(viewDay(spec, chooseJob(party, 'order'), 'en').selected).toBe(
      'real-time',
    )
  })

  it('runs the day after a choice, and not when the job changes', () => {
    const chosen = after('app', 'batch')
    expect(chosen.isSweeping).toBe(true)
    expect(chooseJob(chosen, 'order').isSweeping).toBe(false)
  })

  it('turns away requests that are too big, without a cost', () => {
    const { rows, closer } = viewDay(spec, after('video', 'serverless'), 'en')
    const row = rows.find(({ mode }) => mode === 'serverless')
    expect(row).toMatchObject({
      bars: [],
      work: [],
      cost: null,
      verdict: { text: 'Doesn’t fit', isGood: false },
    })
    expect(row?.refused).toHaveLength(5)
    expect(closer).toMatchObject({
      title: 'The size of each request',
      value: '800\u00a0MB',
      limit: 'Accepts 4\u00a0MB',
      isOver: true,
    })
  })

  it('compares the time when only the time goes over the limit', () => {
    const light = jobs.map((job) => ({ ...job, megabytes: 1 }))
    const { closer } = viewDay(
      { ...spec, jobs: light },
      after('video', 'serverless'),
      'en',
    )
    expect(closer).toMatchObject({
      title: 'The time each request takes',
      value: '20\u00a0minutes',
      limit: 'Accepts 60\u00a0seconds',
      isOver: true,
    })
  })
})

describe('the closer look', () => {
  it('puts the wait on the side of the limit that the verdict says', () => {
    for (const job of jobs)
      for (const mode of MODES) {
        const { closer } = viewDay(spec, after(job.id, mode), 'es')
        const { verdict } = runDay(job, mode, limits)
        const end = closer.parts.at(-1)?.to ?? 0
        expect(end > closer.limitAt).toBe(verdict !== 'works')
        expect(closer.isOver).toBe(verdict !== 'works')
        expect(end).toBeLessThanOrEqual(CLOSER.reach + 1e-9)
        expect(closer.limitAt).toBeLessThanOrEqual(CLOSER.reach)
      }
  })

  it('draws the parts one after another, to scale', () => {
    const { closer } = viewDay(spec, after('party', 'serverless'), 'es')
    const [start, work] = closer.parts
    expect(start?.from).toBe(0)
    expect(start?.to).toBe(work?.from)
    // 5 and 2 of the 10 seconds this job accepts.
    expect((start?.to ?? 0) / closer.limitAt).toBeCloseTo(0.5)
    expect((work?.to ?? 0) / closer.limitAt).toBeCloseTo(0.7)
    expect(closer.parts.map(({ text }) => text)).toEqual([
      'Arranque: 5\u00a0segundos',
      'Trabajo: 2\u00a0segundos',
    ])
  })
})

describe('the goal', () => {
  const uses = LAB_USES.flatMap((use) =>
    use.spec.id === 'inference-modes'
      ? [{ lesson: use.lesson, spec: use.spec }]
      : [],
  )

  it.each(uses)('can be met in $lesson, and is not at the start', (use) => {
    expect(inferenceModesIssues(use.spec)).toEqual([])
    for (const locale of LOCALES) {
      const start = startDay(use.spec)
      expect(viewDay(use.spec, start, locale).goal.reached).toBe(false)

      const end = use.spec.jobs.reduce((state, job, index) => {
        const { goal } = viewDay(use.spec, state, locale)
        expect(goal.reached, `${index} of the jobs solved`).toBe(false)
        const best = bestMode(job, use.spec.limits)
        if (!best) throw new Error(`Nothing is best for ${job.id}`)
        return chooseMode(chooseJob(state, job.id), best)
      }, start)
      const { goal, cases } = viewDay(use.spec, end, locale)
      expect(goal.reached).toBe(true)
      expect(cases.every(({ isDone }) => isDone)).toBe(true)
      for (const { label } of use.spec.jobs)
        expect(goal.text).toContain(label[locale])
    }
  })

  it('stays met when the reader tries another way', () => {
    const best = (['real-time', 'batch', 'serverless', 'asynchronous'] as const)
      .map((mode, index) => ({ mode, id: jobs[index]?.id ?? '' }))
      .reduce(
        (state, { mode, id }) => chooseMode(chooseJob(state, id), mode),
        startDay(spec),
      )
    const { goal } = viewDay(spec, chooseMode(best, 'batch'), 'en')
    expect(goal.reached).toBe(true)
    expect(goal.text).toContain('The shops’ app: real-time.')
  })

  it('ends with the three clues, worded as the lesson words them', () => {
    const end = jobs.reduce(
      (state, job) =>
        chooseMode(chooseJob(state, job.id), bestMode(job, limits) ?? 'batch'),
      startDay(spec),
    )
    expect(viewDay(spec, end, 'es').goal.text).toContain(
      'depende de cuándo llegan las solicitudes, cuánto pesan o tardan y quién espera la respuesta.',
    )
    expect(viewDay(spec, end, 'en').goal.text).toContain(
      'depends on when the requests arrive, how big or slow they are and who is waiting for the answer.',
    )
  })
})

it('says that the minutes with an empty queue are invented too', () => {
  for (const locale of LOCALES)
    expect(INFERENCE_MODES_TEXT.simulated[locale]).toContain(
      plain(sayDuration(RULES.quiet, locale)),
    )
})

it('fills every slot of every text', () => {
  for (const locale of LOCALES)
    for (const { id } of jobs)
      for (const mode of MODES) {
        const view = JSON.stringify(viewDay(spec, after(id, mode), locale))
        expect(view).not.toMatch(/\{\w+\}|undefined|NaN/)
      }
})
