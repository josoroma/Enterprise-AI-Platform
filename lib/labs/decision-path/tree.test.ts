import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { FRAMES } from '@/lib/labs/decision-path/constants'
import { placeTree, viewTree, widthOf } from '@/lib/labs/decision-path/tree'
import type { PathState, Spec, Tree } from '@/lib/labs/decision-path/types'
import {
  answerQuestion,
  chooseCase,
  startPath,
} from '@/lib/labs/decision-path/utils'
import { labSample } from '@/lib/testing/lab-sample'

const LESSONS = [
  'when-to-use-ai',
  'aws-genai-services',
  'customization-tradeoffs',
  'compliance-on-aws',
] as const

const FRAME_IDS = ['small', 'narrow', 'wide'] as const

const water = labSample('decision-path', 'when-to-use-ai')
const services = labSample('decision-path', 'aws-genai-services')

/** Seven questions in a row and eight ends, with the longest texts allowed. */
const largest = (): Spec => {
  const word = (length: number) =>
    Array.from({ length }, (_, index) => (index % 9 === 8 ? ' ' : 'n')).join('')
  const text = (length: number) => ({ es: word(length), en: word(length) })
  const end = (index: number) => `end-${index}`
  return {
    id: 'decision-path',
    questions: Array.from({ length: 7 }, (_, index) => ({
      id: `question-${index}`,
      text: text(130),
      answers: [
        { id: 'leave', label: text(30), to: end(index) },
        {
          id: 'stay',
          label: text(30),
          to: index === 6 ? end(7) : `question-${index + 1}`,
        },
      ],
    })),
    ends: Array.from({ length: 8 }, (_, index) => ({
      id: end(index),
      label: text(56),
      note: text(200),
    })),
    cases: [],
    finding: text(240),
  }
}

type Box = { left: number; right: number; top: number; bottom: number }
type Disc = { x: number; y: number; r: number }

const overlap = (a: Box, b: Box): boolean =>
  a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom

/** From the edge of a circle to a box. Under 0, one is over the other. */
const clearance = ({ x, y, r }: Disc, box: Box): number =>
  Math.hypot(
    Math.max(box.left - x, 0, x - box.right),
    Math.max(box.top - y, 0, y - box.bottom),
  ) - r

const apart = (a: Disc, b: Disc): number =>
  Math.hypot(a.x - b.x, a.y - b.y) - a.r - b.r

/** The box of every text and the circle of every mark, by what they are. */
const shapesOf = ({ frame, ends, branches, questions }: Tree) => {
  const { fontSize, leading, textGap, radius, mark } = frame
  return {
    names: ends.map(({ lines, x, y }) => ({
      left: x + textGap,
      right: x + textGap + Math.max(...lines.map((l) => widthOf(l, fontSize))),
      top: y - (lines.length * leading) / 2 + 2,
      bottom: y + (lines.length * leading) / 2 - 2,
    })),
    labels: branches.map(({ label }) => ({
      left: label.x,
      right: label.x + widthOf(label.text, fontSize),
      top: label.y - fontSize * 0.72,
      bottom: label.y,
    })),
    /** With the ring of an open question around each one. */
    circles: questions.map(({ id, x, y }) => ({ id, x, y, r: radius + 4 })),
    checks: ends.map(({ x, y }) => ({ x, y, r: mark })),
    crosses: branches.map(({ from, gate }) => ({ from, ...gate, r: mark })),
  }
}

/** How wide a taper is where it starts and where it ends, and where that is. */
const edgesOf = (taper: string) => {
  const [left = 0, top = 0, ...others] = (taper.match(/[\d.]+/g) ?? []).map(
    Number,
  )
  const [, , , , lowLeft = 0, bottom = 0, lowRight = 0] = others
  const right = others.at(-2) ?? 0
  return { above: right - left, below: lowRight - lowLeft, top, bottom }
}

const solve = (spec: Spec, ids: readonly string[]): PathState =>
  ids.reduce(
    (state, id) =>
      (spec.cases.find((item) => item.id === id)?.path ?? []).reduce(
        (now, { answer }) => answerQuestion(spec, now, answer),
        chooseCase(state, id),
      ),
    startPath(spec),
  )

const uses = [
  ...LESSONS.map((lesson) => ({
    name: lesson as string,
    spec: labSample('decision-path', lesson),
  })),
  { name: 'the largest tree', spec: largest() },
].flatMap((use) =>
  FRAME_IDS.flatMap((size) =>
    LOCALES.map((locale) => ({ ...use, size, locale })),
  ),
)

describe.each(uses)('$name, $size, $locale', ({ spec, size, locale }) => {
  const tree = placeTree(spec, FRAMES[size], locale)
  const { names, labels, circles, checks, crosses } = shapesOf(tree)

  it('stays inside the drawing', () => {
    const around = [...circles, ...checks, ...crosses].map(({ x, y, r }) => ({
      left: x - r,
      right: x + r,
      top: y - r,
      bottom: y + r,
    }))
    for (const box of [...names, ...labels, ...around]) {
      expect(box.left).toBeGreaterThanOrEqual(0)
      expect(box.right).toBeLessThanOrEqual(tree.frame.width)
      expect(box.top).toBeGreaterThanOrEqual(0)
      expect(box.bottom).toBeLessThanOrEqual(tree.height)
    }
  })

  it('never writes one thing over another', () => {
    const texts = [...names, ...labels]
    texts.forEach((box, index) => {
      for (const other of texts.slice(index + 1))
        expect(overlap(box, other)).toBe(false)
      for (const disc of [...circles, ...checks])
        expect(clearance(disc, box)).toBeGreaterThan(0)
    })
  })

  it('has room for a cross on any answer', () => {
    for (const cross of crosses) {
      for (const box of [...names, ...labels])
        expect(clearance(cross, box)).toBeGreaterThan(0)
      for (const check of checks) expect(apart(cross, check)).toBeGreaterThan(0)
      const open = circles.find(({ id }) => id === cross.from)
      expect(open && apart(cross, open)).toBeGreaterThan(0)
    }
  })

  it('frames a name without touching the answers', () => {
    for (const { x, box } of tree.ends) {
      const frame = {
        left: x,
        right: tree.frame.width,
        top: box.y - 1,
        bottom: box.y + box.height + 1,
      }
      for (const label of labels) {
        // Some letters go under the line.
        const whole = { ...label, bottom: label.bottom + 3 }
        expect(overlap(whole, frame)).toBe(false)
      }
    }
  })

  it('has a row for each end, in the order the lesson lists them', () => {
    const tops = tree.ends.map(({ box }) => box.y)
    const bottoms = tree.ends.map(({ box }) => box.y + box.height)
    tops.slice(1).forEach((top, index) => {
      expect(top).toBeGreaterThan(bottoms[index] ?? 0)
    })
  })

  it('has room to narrow the gray line before the next branch', () => {
    const rowOf = new Map(
      [...tree.questions, ...tree.ends].map(({ id, y }) => [id, y]),
    )
    for (const { id, y } of tree.questions) {
      const below = tree.branches
        .filter(({ from }) => from === id)
        .map((branch) => rowOf.get(branch.id) ?? 0)
        .filter((row) => row > y)
        .sort((a, b) => a - b)
      below.slice(1).forEach((row, index) => {
        expect(row - (below[index] ?? 0)).toBeGreaterThan(
          tree.frame.stream.taper,
        )
      })
    }
  })

  it('goes right with each question, and never up', () => {
    const places = [...tree.questions, ...tree.ends]
    const placeOf = (id: string) => places.find((place) => place.id === id)
    for (const { id, from } of tree.branches) {
      expect(placeOf(id)?.x).toBeGreaterThan(placeOf(from)?.x ?? Infinity)
      expect(placeOf(id)?.y).toBeGreaterThanOrEqual(placeOf(from)?.y ?? 0)
    }
  })
})

describe('the answers on the tree', () => {
  it.each(LESSONS)('are all there, and whole, in %s', (lesson) => {
    const spec = labSample('decision-path', lesson)
    for (const locale of LOCALES)
      for (const size of FRAME_IDS) {
        const { branches } = placeTree(spec, FRAMES[size], locale)
        expect(branches.map(({ id, label }) => [id, label.text])).toEqual(
          spec.questions.flatMap(({ answers }) =>
            answers.map(({ to, label }) => [to, label[locale]]),
          ),
        )
      }
  })

  it('go on the line when they fit, and over the name when they do not', () => {
    const { ends, branches } = placeTree(water, FRAMES.narrow, 'en')
    const placeOf = (id: string) => {
      const end = ends.find((item) => item.id === id)
      const label = branches.find((item) => item.id === id)?.label
      return {
        x: (label?.x ?? 0) - (end?.x ?? 0),
        isOver: label?.x === (end?.x ?? 0) + FRAMES.narrow.textGap,
      }
    }
    expect(placeOf('program').x).toBeLessThan(0)
    expect(placeOf('clustering').isOver).toBe(true)
  })
})

describe('the tree as a case moves', () => {
  const look = (spec: Spec, state: PathState, locale: Locale = 'en') => {
    const view = viewTree(spec, state, placeTree(spec, FRAMES.wide, locale))
    const by = (items: readonly { id: string; look: string }[]) =>
      Object.fromEntries(items.map((item) => [item.id, item.look]))
    return {
      ...view,
      looks: {
        questions: by(view.questions),
        branches: by(view.branches),
        ends: by(view.ends),
      },
    }
  }

  it('opens the first question, with every end ahead', () => {
    const { looks, run, pieces } = look(water, startPath(water))
    expect(looks.questions.rule).toBe('open')
    expect(looks.branches).toMatchObject({
      program: 'open',
      examples: 'open',
      benefit: 'ahead',
    })
    expect(new Set(Object.values(looks.ends))).toEqual(new Set(['ahead']))
    expect(run).toBeNull()
    expect(pieces.every(({ width }) => width === 0)).toBe(true)
  })

  it('lights the path and leaves the other branches behind', () => {
    const state = answerQuestion(
      water,
      chooseCase(startPath(water), 'leak'),
      'no',
    )
    const { looks, run } = look(water, state)
    expect(looks.questions).toMatchObject({ rule: 'passed', examples: 'open' })
    expect(looks.branches).toMatchObject({
      examples: 'taken',
      program: 'aside',
    })
    expect(looks.ends).toMatchObject({ program: 'aside', 'not-yet': 'ahead' })
    expect(run?.returns).toBe(false)
  })

  it('closes a branch the case contradicts', () => {
    const state = answerQuestion(water, startPath(water), 'no')
    const { looks, run, branches } = look(water, state)
    expect(looks.questions.rule).toBe('open')
    expect(looks.branches).toMatchObject({
      examples: 'closed',
      program: 'open',
    })
    expect(run).toMatchObject({
      returns: true,
      path: branches.find(({ id }) => id === 'examples')?.path,
    })
  })

  it('keeps the way down open while one of the answers that share it is', () => {
    const last = ['no', 'yes', 'yes', 'no', 'number', 'groups'].reduce(
      (state, id) => answerQuestion(water, state, id),
      chooseCase(startPath(water), 'leak'),
    )
    const { pieces } = look(water, last)
    const looks = Object.fromEntries(pieces.map(({ id, look }) => [id, look]))
    expect(looks).toMatchObject({
      examples: 'taken',
      'clustering-down': 'open',
      clustering: 'closed',
      classification: 'open',
      regression: 'closed',
    })
  })

  it('ends with one end lit and the rest aside', () => {
    const { looks } = look(water, solve(water, ['valve']))
    expect(looks.ends['not-yet']).toBe('reached')
    const others = Object.entries(looks.ends).filter(([id]) => id !== 'not-yet')
    expect(others.every(([, item]) => item === 'aside')).toBe(true)
  })

  it('marks the end of each solved case', () => {
    const { ends } = look(water, solve(water, ['bill', 'valve']))
    const marked = ends.filter(({ marks }) => marks.length > 0)
    expect(marked.map(({ id }) => id)).toEqual(['program', 'not-yet'])
  })

  it('piles the marks of cases that share an end, inside the line', () => {
    const [bill] = water.cases
    if (!bill) throw new Error('No case')
    const twins = Array.from({ length: 6 }, (_, index) => ({
      ...bill,
      id: `bill-${index}`,
    }))
    const spec = { ...water, cases: twins }
    const state = solve(
      spec,
      twins.map(({ id }) => id),
    )
    for (const size of FRAME_IDS) {
      const tree = placeTree(spec, FRAMES[size], 'en')
      const [end] = viewTree(spec, state, tree).ends
      const [question] = tree.questions
      const xs = end?.marks.map(({ x }) => x) ?? []
      expect(xs).toHaveLength(6)
      expect(xs.at(-1)).toBe(end?.x)
      expect(new Set(xs).size).toBe(6)
      expect(Math.min(...xs)).toBeGreaterThan(question?.x ?? Infinity)
    }
  })
})

describe('the gray line', () => {
  const widths = (spec: Spec, ids: readonly string[]) => {
    const tree = placeTree(spec, FRAMES.wide, 'en')
    const { pieces } = viewTree(spec, solve(spec, ids), tree)
    return Object.fromEntries(pieces.map(({ id, width }) => [id, width]))
  }
  const { base, perCase } = FRAMES.wide.stream
  const of = (count: number) => base + perCase * count

  it('gets narrower as the cases leave', () => {
    const all = widths(
      water,
      water.cases.map(({ id }) => id),
    )
    expect(all).toMatchObject({
      program: of(1),
      examples: of(4),
      'not-yet': of(1),
      benefit: of(3),
      'not-worth-it': of(1),
      'free-text': of(2),
      foundation: of(1),
      answer: of(1),
      classification: of(1),
      regression: 0,
    })
  })

  it('splits the seven requests of the cooperative in two and five', () => {
    const all = widths(
      services,
      services.cases.map(({ id }) => id),
    )
    expect(all).toMatchObject({ who: of(2), model: of(5) })
  })

  describe.each(['small', 'narrow'] as const)('on a phone, %s', (size) => {
    const frame = FRAMES[size]
    const { stream, corner } = frame
    const of = (count: number) => stream.base + stream.perCase * count
    const tree = placeTree(services, frame, 'en')
    const tapers = (ids: readonly string[]) =>
      viewTree(services, solve(services, ids), tree).pieces.flatMap(
        ({ id, width, taper }) =>
          taper ? [{ id, width, ...edgesOf(taper) }] : [],
      )

    it('narrows little by little where a branch leaves', () => {
      const all = tapers(services.cases.map(({ id }) => id))
      expect(all).toMatchObject([
        { id: 'model', width: of(5), above: of(7), below: of(5) },
        { id: 'acts', width: of(3), above: of(5), below: of(3) },
      ])
      const turns = ['who', 'exists'].map(
        (id) =>
          (tree.questions.find((item) => item.id === id)?.y ?? 0) - corner,
      )
      expect(all.map(({ top }) => top)).toEqual(turns)
      expect(all.map(({ bottom }) => bottom)).toEqual(
        turns.map((y) => y + stream.taper),
      )
    })

    it('leaves no gap where it goes on', () => {
      const { pieces } = viewTree(services, startPath(services), tree)
      const longer = pieces.filter(({ path, band }) => band !== path)
      expect(longer.map(({ id }) => id)).toEqual(['who-down', 'exists-down'])
      for (const { path, band } of longer) expect(band).toBe(`${path}v1`)
    })

    it('keeps its width where no case left', () => {
      const [first] = tapers(['lots'])
      expect(first).toMatchObject({ above: of(1), below: of(1) })
    })

    it('leaves no tip under a branch when no case went on', () => {
      const [first] = tapers(['sales', 'orders'])
      expect(first).toMatchObject({ width: 0, above: 0, below: 0 })
    })
  })

  it('is never wider than a question, with eight cases', () => {
    for (const { stream, radius } of Object.values(FRAMES))
      expect(stream.base + 8 * stream.perCase).toBeLessThanOrEqual(2.2 * radius)
  })
})
