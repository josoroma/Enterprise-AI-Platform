import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  FRAMES,
  LETTER,
  MAP,
  STATE_WORDS,
} from '@/lib/labs/retention-timeline/constants'
import { everyPlan } from '@/lib/labs/retention-timeline/issues'
import type {
  Event,
  Plan,
  RetentionState,
  Stop,
  TrackPicture,
} from '@/lib/labs/retention-timeline/types'
import {
  countMet,
  describeMap,
  describeTrack,
  drawMap,
  drawTrack,
  formatStop,
  isOffered,
  judgeRules,
  keepOrder,
  landOn,
  listMarks,
  meets,
  moveDate,
  readPlan,
  setPlace,
  setRecording,
  setRoute,
  settle,
  startRetention,
  viewDate,
} from '@/lib/labs/retention-timeline/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('retention-timeline', 'data-governance')
const { tracks, places, routes, rules } = spec
const [payslips, conversations] = tracks

const kept = (plan: Plan) =>
  rules
    .filter(({ test }) => meets(test, plan, places, routes))
    .map(({ id }) => id)

const good: Plan = {
  days: {
    'payslips.archive': 365,
    'payslips.delete': 1825,
    'conversations.delete': 60,
  },
  isRecording: true,
  place: 'frankfurt',
  route: 'geographic',
}

describe('the rules of the payroll', () => {
  it('keeps one when nothing has been decided', () => {
    const never = {
      'payslips.archive': 'never',
      'payslips.delete': 'never',
      'conversations.delete': 'never',
    } as const
    expect(
      kept({
        days: never,
        isRecording: false,
        place: 'frankfurt',
        route: 'global',
      }),
    ).toEqual(['at-hand'])
  })

  it('works with these dates in Europe and with no others', () => {
    const plans = everyPlan(spec).filter(
      (plan) => kept(plan).length === rules.length,
    )
    const seen = (read: (plan: Plan) => unknown) => [
      ...new Set(plans.map(read)),
    ]
    expect(seen(({ days }) => days['payslips.archive'])).toEqual([365, 730])
    expect(seen(({ days }) => days['payslips.delete'])).toEqual([1825, 2190])
    expect(seen(({ days }) => days['conversations.delete'])).toEqual([60, 90])
    expect(seen(({ place }) => place)).toEqual(['frankfurt', 'ireland'])
    expect(seen(({ route }) => route)).toEqual(['geographic', 'same'])
    expect(plans).toHaveLength(2 * 2 * 2 * 2 * 2)
  })

  it('has no proof of the conversations with the record off', () => {
    expect(kept(good)).toHaveLength(5)
    expect(kept({ ...good, isRecording: false })).not.toContain('proof')
  })

  it('leaves Europe with the global route', () => {
    expect(kept({ ...good, route: 'global' })).not.toContain('in-europe')
  })
})

describe('keepOrder', () => {
  const dates = {
    archive: payslips?.archive?.stops,
    delete: payslips?.delete.stops ?? [],
  }

  it('takes the other date along to the nearest one that fits', () => {
    expect(
      keepOrder(dates, { archive: 1825, delete: 1825 }, 'archive'),
    ).toEqual({ archive: 1825, delete: 2190 })
    expect(keepOrder(dates, { archive: 730, delete: 365 }, 'delete')).toEqual({
      archive: 90,
      delete: 365,
    })
  })

  it('leaves dates in order alone', () => {
    const days = { archive: 365, delete: 1825 }
    expect(keepOrder(dates, days, 'archive')).toEqual(days)
    expect(keepOrder(dates, { delete: 30 }, 'delete')).toEqual({ delete: 30 })
  })
})

describe('isOffered', () => {
  it('keeps the European route in Europe', () => {
    const offered = (id: string) =>
      routes
        .filter((route) =>
          places.some((place) => place.id === id && isOffered(route, place)),
        )
        .map((route) => route.id)
    expect(offered('frankfurt')).toEqual(['global', 'geographic', 'same'])
    expect(offered('sao-paulo')).toEqual(['global', 'same'])
  })
})

const stopsOf = (event: Event): readonly Stop[] =>
  payslips?.[event]?.stops ?? []

type Step = (state: RetentionState) => RetentionState

const date =
  (track: string, event: Event, stop: Stop): Step =>
  (state) =>
    moveDate(spec, state, track, event, stop)
const archive = (stop: Stop) => date('payslips', 'archive', stop)
const erase = (stop: Stop) => date('payslips', 'delete', stop)
const forget = (stop: Stop) => date('conversations', 'delete', stop)
const record =
  (isOn: boolean): Step =>
  (state) =>
    setRecording(state, isOn)
const place =
  (id: string): Step =>
  (state) =>
    setPlace(spec, state, id)
const route =
  (id: string): Step =>
  (state) =>
    setRoute(state, id)

const after = (...steps: Step[]): RetentionState =>
  steps.reduce((state, step) => settle(spec, step(state)), startRetention(spec))

const solved = [
  archive(730),
  erase(1825),
  record(true),
  forget(60),
  route('geographic'),
]

describe('what a reader moves', () => {
  it('opens with one rule of five, and nothing decided', () => {
    const { plan, isDone } = startRetention(spec)
    expect(countMet(judgeRules(spec, plan))).toBe(1)
    expect(new Set(Object.values(plan.days))).toEqual(new Set(['never']))
    expect(plan).toMatchObject({
      isRecording: false,
      place: 'frankfurt',
      route: 'global',
    })
    expect(isDone).toBe(false)
  })

  it('has 32 plans that meet everything, out of 760', () => {
    const plans = everyPlan(spec)
    expect(plans).toHaveLength(760)
    expect(
      plans.filter((plan) => countMet(judgeRules(spec, plan)) === 5),
    ).toHaveLength(32)
  })

  it('is done with all the rules, and stays done after that', () => {
    expect(after(...solved.slice(0, -1)).isDone).toBe(false)
    expect(after(...solved).isDone).toBe(true)
    const broken = after(...solved, route('global'))
    expect(countMet(judgeRules(spec, broken.plan))).toBe(4)
    expect(broken.isDone).toBe(true)
  })

  it('is not done while a finger passes over the right date', () => {
    const [last, ...others] = [erase(1825), archive(730)].concat(
      record(true),
      forget(60),
      route('geographic'),
    )
    const held = after(...others)
    const passing = last?.(held) ?? held
    expect(countMet(judgeRules(spec, passing.plan))).toBe(5)
    expect(passing.isDone).toBe(false)
    expect(settle(spec, passing).isDone).toBe(true)
    expect(settle(spec, held)).toBe(held)
  })

  it('takes the other date along', () => {
    expect(after(erase(1825), archive(1825)).plan.days).toMatchObject({
      'payslips.archive': 1825,
      'payslips.delete': 2190,
    })
    expect(after(archive(730), erase(365)).plan.days).toMatchObject({
      'payslips.archive': 90,
      'payslips.delete': 365,
    })
  })

  it('gives the other date back when the same slider makes room again', () => {
    const days = (...steps: Step[]) => {
      const { plan } = after(archive(730), erase(1825), ...steps)
      return [plan.days['payslips.archive'], plan.days['payslips.delete']]
    }
    expect(days(archive(1825))).toEqual([1825, 2190])
    expect(days(archive(1825), archive(730))).toEqual([730, 1825])
    expect(days(erase(365))).toEqual([90, 365])
    // Still in the way at 2 years, so it only goes back as far as it can.
    expect(days(erase(365), erase(730))).toEqual([365, 730])
    expect(days(erase(365), erase(730), erase(1825))).toEqual([730, 1825])
  })

  it('leaves the other date where it is once the reader moves something else', () => {
    const { plan } = after(
      erase(1825),
      archive(1825),
      record(true),
      archive(730),
    )
    expect(plan.days).toMatchObject({
      'payslips.archive': 730,
      'payslips.delete': 2190,
    })
    const chosen = after(erase(1825), archive(1825), erase('never'))
    expect(archive(730)(chosen).plan.days['payslips.delete']).toBe('never')
  })

  it('changes a route the new place does not have', () => {
    const moved = after(route('geographic'), place('sao-paulo'))
    expect(moved.plan).toMatchObject({ place: 'sao-paulo', route: 'global' })
    expect(after(route('same'), place('sao-paulo')).plan.route).toBe('same')
  })

  it('leaves the state alone when nothing moved', () => {
    const state = after(archive(730))
    expect(archive(730)(state)).toBe(state)
    expect(place('frankfurt')(state)).toBe(state)
    expect(route('global')(state)).toBe(state)
  })
})

describe('the sliders', () => {
  const marks = listMarks(spec)
  const stops = payslips?.archive?.stops ?? []

  it('share the marks of every date, with never at the end', () => {
    expect(marks).toEqual([30, 60, 90, 365, 730, 1825, 2190, 'never'])
    expect(viewDate(marks, 90, 'es')).toEqual({
      display: '90 días',
      value: 3,
      max: 8,
    })
  })

  it('take a finger to the nearest stop', () => {
    const drag = (from: Stop, to: number) =>
      landOn(marks, stops, from, to, true)
    expect(drag('never', 5)).toBe(730)
    expect(drag('never', 0)).toBe(90)
    // 6 years is not a stop to archive. It is as far from 5 as from never.
    expect(drag(1825, 7)).toBe(1825)
    expect(drag('never', 7)).toBe('never')
  })

  it('take a key over the marks that are not stops', () => {
    const press = (from: Stop, to: number) =>
      landOn(marks, stops, from, to, false)
    expect(press('never', 7)).toBe(1825)
    expect(press(1825, 7)).toBe('never')
    expect(press(90, 2)).toBe(90)
    expect(press(730, 0)).toBe(90)
    expect(press(730, 8)).toBe('never')
    const gone = tracks[1]?.delete.stops ?? []
    expect(landOn(marks, gone, 365, 5, false)).toBe('never')
    expect(landOn(marks, gone, 'never', 7, false)).toBe(365)
  })

  it('say a date in days or in years', () => {
    expect(formatStop(30, 'es')).toBe('30 días')
    expect(formatStop(365, 'es')).toBe('1 año')
    expect(formatStop(2190, 'en')).toBe('6 years')
    expect(formatStop('never', 'en')).toBe('never')
  })
})

describe.each(Object.values(FRAMES))('the band, $width wide', (frame) => {
  const pictures = (plan: Plan): TrackPicture[] =>
    LOCALES.flatMap((locale) =>
      tracks.map((track) => drawTrack(spec, track, plan, frame, locale)),
    )
  // A band shows dates only, so one place and one route are enough.
  const plans = everyPlan(spec).filter(
    ({ place, route }) => place === 'frankfurt' && route === 'global',
  )
  const drawn = plans.map(pictures)

  it('stays inside its drawing with every plan', () => {
    expect(drawn).toHaveLength(95)
    for (const { height, band, windows, lines } of drawn.flat()) {
      const xs = [
        band.start,
        band.end,
        ...windows.flatMap(({ x, width, badgeX }) => [
          x,
          x + width,
          badgeX - frame.lane.badge,
          badgeX + frame.lane.badge,
        ]),
      ]
      const ys = [
        ...windows.map(({ y }) => y),
        ...lines.flatMap(({ top, bottom }) => [top, bottom]),
      ]
      expect(Math.min(...xs, ...ys)).toBeGreaterThanOrEqual(0)
      expect(Math.max(...xs)).toBeLessThanOrEqual(frame.width)
      expect(Math.max(...ys)).toBeLessThanOrEqual(height)
    }
  })

  it('puts the date inside a bar only when it meets the rule', () => {
    const windows = drawn.flat().flatMap((picture) => picture.windows)
    expect(
      windows.filter(
        ({ x, width, puckX, isInside }) =>
          (puckX >= x && puckX <= x + width) !== isInside,
      ),
    ).toEqual([])
    expect(
      Math.min(...windows.map(({ puckX, badgeX }) => Math.abs(puckX - badgeX))),
    ).toBeGreaterThanOrEqual(frame.lane.badge + frame.lane.puck)
  })

  it('names a stretch only where the word fits', () => {
    for (const each of drawn)
      for (const [index, { band, words }] of each.entries()) {
        const locale = LOCALES[Math.floor(index / tracks.length)]
        const room = {
          'at-hand': band.archiveX - band.start,
          archived: band.deleteX - band.archiveX,
          gone: band.end - band.deleteX,
        }
        expect(
          words.filter(
            ({ state, text }) =>
              text !== (locale && STATE_WORDS[state][locale]) ||
              room[state] <= text.length * LETTER * frame.fontSize,
          ),
        ).toEqual([])
      }
  })

  it('shows what exists, what is in the archive and what is gone', () => {
    const states = (...steps: Step[]) =>
      pictures(after(...steps).plan)[0]?.cells.map(({ state }) => state)
    expect(new Set(states())).toEqual(new Set(['at-hand']))
    expect(states(archive(730), erase(1825))).toEqual([
      ...Array<string>(5).fill('at-hand'),
      'archived',
      ...Array<string>(2).fill('gone'),
    ])
  })

  it('writes each unit once, under its own marks', () => {
    const [picture] = pictures(startRetention(spec).plan)
    expect(picture?.units.map(({ text }) => text)).toEqual(['días', 'años'])
    expect(picture?.marks.map(({ label }) => label)).toEqual([
      '30',
      '60',
      '90',
      '1',
      '2',
      '5',
      '6',
      'nunca',
    ])
  })

  it('keeps nothing of the conversations with the record off', () => {
    const [, off] = pictures(startRetention(spec).plan)
    expect(off?.band.isRecorded).toBe(false)
    expect(off?.words).toEqual([])
    const [, on] = pictures(after(record(true)).plan)
    expect(on?.words.map(({ text }) => text)).toEqual(['a mano'])
  })
})

describe('the map', () => {
  const draw = (...steps: Step[]) => drawMap(spec, after(...steps).plan, 'es')
  const states = (picture: ReturnType<typeof draw>) =>
    [...picture.places, ...picture.others].map(({ state }) => state)

  it('draws each place on its side of the border', () => {
    const { area } = MAP
    for (const { x, isInside } of draw().places)
      expect(x > area.x && x < area.x + area.width).toBe(isInside)
  })

  it('sends the global route out of the area, from Frankfurt too', () => {
    const picture = draw()
    expect(states(picture)).not.toContain('idle')
    expect(picture.links).toHaveLength(9)
    expect(picture.links.some(({ state }) => state === 'breaks')).toBe(true)
    expect(picture.isMet).toBe(false)
  })

  it('keeps the route of the area inside it', () => {
    const picture = draw(route('geographic'))
    expect(picture.links).toHaveLength(3)
    expect(states(picture)).not.toContain('breaks')
    expect(picture.isMet).toBe(true)
  })

  it('runs no line through a Region it does not go to', () => {
    for (const { id: home } of places) {
      const picture = draw(place(home))
      const dots = [...picture.places, ...picture.others]
      const from = dots.find(({ id }) => id === home)
      for (const { id, d } of picture.links) {
        const [x1 = 0, y1 = 0, x2 = 0, y2 = 0, x3 = 0, y3 = 0] = (
          d.match(/\d+/g) ?? []
        ).map(Number)
        const along = Array.from({ length: 99 }, (_, index) => index / 98)
        const near = dots
          .filter((dot) => dot !== from && !(dot.x === x3 && dot.y === y3))
          .filter((dot) =>
            along.some((t) => {
              const on = (a: number, b: number, c: number) =>
                (1 - t) ** 2 * a + 2 * t * (1 - t) * b + t ** 2 * c
              return (
                Math.hypot(on(x1, x2, x3) - dot.x, on(y1, y2, y3) - dot.y) < 6
              )
            }),
          )
        expect(near, id).toEqual([])
      }
    }
  })

  it('draws no line when the model works where the data is', () => {
    expect(draw(route('same'))).toMatchObject({ links: [], isMet: true })
    const far = draw(route('same'), place('sao-paulo'))
    expect(far).toMatchObject({ links: [], isMet: false })
    expect(far.places.find(({ isStored }) => isStored)?.state).toBe('breaks')
  })
})

describe('the reading', () => {
  const read = (...steps: Step[]) => readPlan(spec, after(...steps), 'en')

  it('starts with what nobody decided', () => {
    expect(read()).toMatch(/^Rules met: 1 of 5\. Nobody has decided/)
  })

  it('names the rule that was met, and the one that broke', () => {
    expect(read(archive(730))).toContain(
      `Rule 2 is now met: “${rules[1]?.text.en}”.`,
    )
    expect(read(archive(730), archive(1825))).toMatch(
      /^Rule 2 is no longer met/,
    )
    expect(read(...solved, route('global'))).toMatch(/^Rule 5 is no longer met/)
  })

  it('says what the date does that the rule does not allow', () => {
    const on = record(true)
    const tell = (...steps: Step[]) => read(on, ...steps)
    expect(tell(forget(60), forget(30))).toMatch(
      /^Rule 4 is no longer met.* 30 days is too early: this rule’s minimum is 60 days\.$/,
    )
    expect(tell(forget(60), forget(365))).toMatch(
      /^Rule 4 is no longer met.* 1 year is too late: this rule’s maximum is 90 days\.$/,
    )
    expect(tell(forget(30), forget(365))).toMatch(
      /^Rule 4 is still not met.* 1 year is too late/,
    )
    expect(read(on)).toMatch(
      /Rule 4 is still not met\. “Never” breaks any maximum, and this rule’s is 90 days\.$/,
    )
    expect(tell(forget(60), record(false))).toMatch(
      /^Rule 4 is no longer met.* off, there is nothing to keep or delete\.$/,
    )
  })

  it('says which half of the place breaks the rule', () => {
    expect(read(place('ireland'))).toMatch(
      /^Rule 5 is still not met.* The model may work anywhere in the world/,
    )
    expect(read(route('same'), place('sao-paulo'))).toMatch(
      /^Rule 5 is no longer met.* stored in South America \(São Paulo\), outside this rule’s area\.$/,
    )
  })

  it('says what else moved', () => {
    expect(read(archive(365), erase(365))).toContain(
      'so “Archive after” moved to 90 days',
    )
    expect(read(route('geographic'), place('sao-paulo'))).toContain(
      '“Geographic profile (EU)” is not offered in South America (São Paulo), so the route moved to “Global profile”.',
    )
  })

  it('says when what moved goes back', () => {
    const back = read(erase(1825), archive(1825), archive(730))
    expect(back).toMatch(
      /^“Delete after” went back to 5 years, where it was\. Rule 2 is now met/,
    )
    expect(back).not.toContain('The archive date comes before')
    expect(read(archive(730), erase(365), erase(730))).toContain(
      'so “Archive after” only went back as far as 1 year.',
    )
    expect(read(archive(730), erase(730), erase(365))).toContain(
      'so “Archive after” moved to 90 days.',
    )
    expect(
      read(erase(1825), archive(1825), archive(730), archive(365)),
    ).not.toContain('Delete after')
  })

  it('explains a date that cannot help while the record is off', () => {
    expect(read(forget(60))).toBe(
      'With “Model invocation logging” off, there is nothing to keep or delete. So no date meets rule 4.',
    )
    expect(read(record(true))).toMatch(/still not met/)
  })

  it('says when a rule is still met', () => {
    expect(read(erase(2190), erase(1825))).toBe(
      'After 5 years, this data no longer exists. Rule 3 is still met.',
    )
  })

  it('sums up a plan that meets everything', () => {
    expect(read(...solved)).toBe(
      `All 5 rules are met at the same time. ${payslips?.name.en}: archive after 2 years, delete after 5 years. ${conversations?.name.en}: delete after 60 days. Place: ${places[0]?.name.en}. Route: ${routes[1]?.name.en}.`,
    )
  })

  it('leaves no gap in any text, whatever the reader did', () => {
    const steps: Step[] = [
      ...stopsOf('archive').map(archive),
      ...stopsOf('delete').map(erase),
      ...(tracks[1]?.delete.stops ?? []).map(forget),
      record(true),
      ...places.map(({ id }) => place(id)),
      ...routes.map(({ id }) => route(id)),
    ]
    for (const first of steps)
      for (const second of steps)
        for (const locale of LOCALES) {
          const state = after(first, second)
          const texts = [
            readPlan(spec, state, locale),
            describeMap(spec, state.plan, locale),
            ...tracks.map((track) =>
              describeTrack(spec, track, state.plan, locale),
            ),
          ]
          expect(texts.join('\n')).not.toMatch(/[{}]|undefined|NaN| {2}|\.\./)
        }
  })
})

describe('the drawings in words', () => {
  it('say what exists and what each rule asks', () => {
    const { plan } = after(archive(730), erase(1825))
    const [first] = tracks
    expect(first && describeTrack(spec, first, plan, 'en')).toBe(
      `${payslips?.name.en}: at hand until 2 years; in the archive until 5 years; then deleted. Rule 1 says to archive from 1 year on: met. Rule 2 says to archive within 2 years: met. Rule 3 says to delete between 5 years and 6 years: met.`,
    )
  })

  it('say where the data is and how far the model goes', () => {
    expect(describeMap(spec, after().plan, 'en')).toBe(
      'The data is stored in Europe (Frankfurt), inside the “European Union” area. Lines reach Regions all over the world, inside and outside the “European Union” area.',
    )
  })
})
