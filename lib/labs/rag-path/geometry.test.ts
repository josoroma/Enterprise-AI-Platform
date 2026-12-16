import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  CUTS,
  FRAMES,
  LAST_STEP,
  MAX_PASSAGES,
  START,
  STEP,
  TEXT,
  TOPICS,
} from '@/lib/labs/rag-path/constants'
import { drawPath, drawTopics } from '@/lib/labs/rag-path/geometry'
import type {
  Box,
  Frame,
  Picture,
  RagPathState,
  Setup,
} from '@/lib/labs/rag-path/types'
import { similarity, startPath } from '@/lib/labs/rag-path/utils'
import type { RagPathSpec } from '@/lib/labs/schema'
import { labSample } from '@/lib/testing/lab-sample'

const sample = labSample('rag-path', 'rag-and-vector-stores')
const [firstDocument] = sample.documents
if (!firstDocument) throw new Error('The sample has no documents')
const [firstSentence] = firstDocument.sentences
if (!firstSentence) throw new Error('The sample has no sentences')

/** As much as the settings allow: five documents of six sentences. */
const fullest: RagPathSpec = {
  ...sample,
  documents: ['one', 'two', 'three', 'four', 'five'].map((id, index) => ({
    id,
    title: firstDocument.title,
    isLate: index === 1,
    sentences: Array.from({ length: 6 }, (_, position) => ({
      text: firstSentence.text,
      about: { pool: 3, [`topic-${index}-${position % 3}`]: 2 },
    })),
  })),
}
/** As little: three documents, one sentence each. */
const barest: RagPathSpec = {
  ...sample,
  documents: sample.documents
    .slice(0, 3)
    .map((item) => ({ ...item, sentences: item.sentences.slice(0, 1) })),
}

const SETUPS: Setup[] = [false, true].flatMap((isSynced) =>
  CUTS.flatMap((cut) =>
    Array.from({ length: MAX_PASSAGES }, (_, index) => ({
      cut,
      count: index + 1,
      isSynced,
    })),
  ),
)

const everyPicture = (spec: RagPathSpec, frame: Frame) =>
  LOCALES.flatMap((locale) =>
    spec.questions.flatMap(({ id }) =>
      SETUPS.flatMap((setup) =>
        Array.from({ length: LAST_STEP + 1 }, (_, step) => ({
          step,
          setup,
          picture: drawPath(
            spec,
            { questionId: id, setup, step, tried: [] },
            locale,
            frame,
          ),
        })),
      ),
    ),
  )

const draw = (
  change: Partial<Setup>,
  step: number = LAST_STEP,
  questionId = 'sunday',
  frame: Frame = FRAMES.narrow,
): Picture => {
  const state: RagPathState = {
    ...startPath(sample),
    questionId,
    setup: { ...START, ...change },
    step,
  }
  return drawPath(sample, state, 'es', frame)
}

const isInside = (inner: Box, outer: Box) =>
  inner.x >= outer.x - 0.01 &&
  inner.y >= outer.y - 0.01 &&
  inner.x + inner.width <= outer.x + outer.width + 0.01 &&
  inner.y + inner.height <= outer.y + outer.height + 0.01

const isApart = (a: Box, b: Box) =>
  a.x + a.width <= b.x + 0.01 ||
  b.x + b.width <= a.x + 0.01 ||
  a.y + a.height <= b.y + 0.01 ||
  b.y + b.height <= a.y + 0.01

const touches = (boxes: Box[]) =>
  boxes.some((box, index) =>
    boxes.slice(index + 1).some((other) => !isApart(box, other)),
  )

const USES = Object.entries({ sample, fullest, barest }).flatMap(
  ([name, spec]) =>
    Object.entries(FRAMES).map(([size, frame]) => ({
      name,
      size,
      spec,
      frame: frame satisfies Frame,
    })),
)

describe.each(USES)('the $name settings in the $size drawing', (use) => {
  const pictures = everyPicture(use.spec, use.frame)

  it('keeps every shape inside the drawing', () => {
    const outside = pictures.flatMap(({ picture }) => {
      const { frame, height, pages, strips, lines, question, rows, prompt } =
        picture
      const page = { x: 0, y: 0, width: frame.width, height }
      const boxes = [
        ...pages.map(({ box }) => box),
        ...strips.map(({ box }) => box),
        ...lines.map((line) => ({ ...line, height: 4 })),
        ...prompt.seats,
        prompt.box,
        question.from,
        question.at,
        picture.chosen,
        ...rows.map((row) => ({
          x: frame.ranking.x,
          y: row.y,
          width: frame.ranking.width,
          height: row.height,
        })),
      ]
      return boxes.filter((box) => !isInside(box, page))
    })
    expect(outside).toEqual([])
  })

  it('keeps the same height whatever the reader does', () => {
    const heights = new Set(
      pictures.map(({ picture }) => Math.round(picture.height)),
    )
    // Titles wrap differently in each language.
    expect(heights.size).toBeLessThanOrEqual(LOCALES.length)
  })

  it('stacks passages in the prompt without touching each other', () => {
    const wrong = pictures.filter(({ picture, step }) => {
      const { seats, box } = picture.prompt
      const taken =
        step >= STEP.prompt ? [...seats, picture.question.at] : seats
      return touches(taken) || seats.some((seat) => !isInside(seat, box))
    })
    expect(wrong).toEqual([])
  })

  it('never lays one passage over another', () => {
    const wrong = pictures.filter(({ picture }) =>
      touches(
        picture.strips.filter(({ isShown }) => isShown).map(({ box }) => box),
      ),
    )
    expect(wrong).toEqual([])
  })

  it('leaves room between the code of a passage and its lines', () => {
    const crowded = pictures.flatMap(({ picture: { frame, strips, lines } }) =>
      frame.prompt.flow === 'across'
        ? []
        : strips.filter(({ isSent, codeAt, code }, index) => {
            const line = lines[index]
            const end = codeAt.x + (code.length * TEXT.mono) / 2
            return isSent && line !== undefined && line.x - end < 5
          }),
    )
    expect(crowded).toEqual([])
  })

  it('keeps the code of a passage inside its strip', () => {
    const cut = pictures.flatMap(({ picture: { strips } }) =>
      strips.filter(({ isShown, hasCode, codeAt, code, box }) => {
        const side = (code.length * TEXT.mono) / 2
        return (
          isShown &&
          hasCode &&
          (codeAt.x - side < box.x + 1 ||
            codeAt.x + side > box.x + box.width - 1)
        )
      }),
    )
    expect(cut).toEqual([])
  })

  it('moves the same pieces in every setup', () => {
    const keys = new Set(
      pictures.map(({ picture }) =>
        picture.strips.map(({ key }) => key).join(),
      ),
    )
    expect(keys.size).toBe(1)
  })
})

describe('the titles of the pages', () => {
  it.each(Object.entries(FRAMES))('fit under them: %s', (_, frame) => {
    for (const locale of LOCALES) {
      const { pages } = drawPath(sample, startPath(sample), locale, frame)
      pages.forEach(({ title, box }, index) => {
        expect(title.map(({ text }) => text).join(' ')).toBe(
          sample.documents[index]?.title[locale],
        )
        for (const { text } of title)
          expect(text.length * TEXT.character).toBeLessThanOrEqual(
            box.width + 1,
          )
      })
    }
  })
})

describe('drawTopics', () => {
  const asked = { pool: 3, hours: 3, sunday: 1 }
  const topics = ['pool', 'hours', 'sunday', 'gym']
  const place = { x: 10, width: 44 }

  it('puts what was asked first and everything else after a gap', () => {
    const bars = drawTopics({ pool: 1, gym: 1 }, asked, topics, place)
    expect(bars.map(({ isAsked }) => isAsked)).toEqual([
      true,
      true,
      true,
      false,
    ])
    expect(bars.map(({ x }) => x)).toEqual([10, 20, 30, 44])
    expect(bars.map(({ height }) => height / TOPICS.height)).toEqual([
      expect.closeTo(Math.SQRT1_2),
      0,
      0,
      expect.closeTo(Math.SQRT1_2),
    ])
  })
})

describe('what each step moves', () => {
  it('leaves the passages in their pages until the search compares them', () => {
    for (const step of [STEP.cut, STEP.numbers]) {
      const { strips, pages } = draw({ cut: 1 }, step)
      const [page] = pages
      const shown = strips.filter(({ isShown }) => isShown)
      expect(shown).toHaveLength(7)
      expect(page && shown[0] && isInside(shown[0].box, page.box)).toBe(true)
    }
    expect(draw({}, STEP.documents).strips.some(({ isShown }) => isShown)).toBe(
      false,
    )
  })

  it('opens a gap between the passages of a page', () => {
    const tops = (cut: Setup['cut']) =>
      draw({ cut }, STEP.cut).pages[0]?.lines.map(({ y }) => y) ?? []
    const gaps = (lines: number[]) =>
      lines.slice(1).map((y, index) => y - (lines[index] ?? 0))
    expect(gaps(tops(0))).toEqual([8, 8, 8])
    expect(gaps(tops(3))).toEqual([8, 8, 12])
    expect(gaps(tops(1))).toEqual([12, 12, 12])
  })

  it('sends only the first passages, and marks their lines in the page', () => {
    const { strips, pages, prompt, question } = draw(
      { cut: 1, count: 2, isSynced: true },
      STEP.prompt,
    )
    const sent = strips.filter(({ isSent }) => isSent)
    expect(sent.map(({ code }) => code)).toEqual(['A1', 'B1'])
    expect(sent.map(({ box }) => box)).toEqual(prompt.seats)
    expect(
      pages.map(({ lines }) => lines.filter((line) => line.isSent).length),
    ).toEqual([1, 1, 0, 0])
    expect(isInside(question.at, prompt.box)).toBe(true)
  })

  it('keeps a seat open when there are fewer passages than asked for', () => {
    const { prompt, strips } = draw({ count: 4 })
    expect(prompt.seats).toHaveLength(4)
    expect(strips.filter(({ isSent }) => isSent)).toHaveLength(
      // The three loaded documents, one strip for each of their sentences.
      7,
    )
  })

  it('shows nothing of a document that nobody has loaded', () => {
    const { pages, strips, lines } = draw({})
    expect(pages.map(({ isLoaded }) => isLoaded)).toEqual([
      true,
      false,
      true,
      true,
    ])
    for (const item of [...strips, ...lines])
      if (item.key.startsWith('minutes')) expect(item.isShown).toBe(false)
  })
})

describe('the ranking', () => {
  it('shows six rows on a phone, ten on a wide screen, and counts the rest', () => {
    const narrow = draw({ cut: 1, isSynced: true })
    expect(narrow.rows).toHaveLength(6)
    expect(narrow.more?.text).toBe('4 más')
    const wide = draw({ cut: 1, isSynced: true }, 5, 'sunday', FRAMES.wide)
    expect(wide.rows).toHaveLength(10)
    expect(wide.more).toBeNull()
  })

  it('draws each bar as long as its number', () => {
    const { rows, frame } = draw({ cut: 1, count: 2, isSynced: true })
    expect(rows.slice(0, 2).map(({ value }) => value)).toEqual(['0.97', '0.93'])
    const { about } = sample.questions[0] ?? { about: {} }
    expect(rows[0]?.bar).toBeCloseTo(
      similarity(about, { pool: 3, hours: 3 }) * frame.ranking.bar.width,
    )
  })

  it('frames the passages that go, and no row that does not exist', () => {
    const pitch = (picture: Picture) =>
      (picture.rows[1]?.y ?? 0) - (picture.rows[0]?.y ?? 0)
    const two = draw({ cut: 1, count: 2 })
    expect(two.chosen.height).toBeCloseTo(2 * pitch(two))
    const four = draw({ count: 4 })
    expect(four.rows).toHaveLength(3)
    expect(four.chosen.height).toBeCloseTo(3 * pitch(four))
  })
})

describe('the thread to the answer', () => {
  it('leaves from what the answer uses', () => {
    const { lines, threads } = draw({ cut: 1, count: 2, isSynced: true })
    expect(lines.filter(({ isUsed }) => isUsed).map(({ key }) => key)).toEqual([
      'minutes-0',
    ])
    expect(threads).toHaveLength(1)
    expect(threads[0]?.isEmpty).toBe(false)
  })

  it('leaves from both passages when the answer needs two', () => {
    const picture = draw(
      { cut: 1, count: 2, isSynced: true },
      LAST_STEP,
      'daughter',
    )
    expect(picture.threads).toHaveLength(2)
  })

  it('is empty when no passage has the fact, and absent before the answer', () => {
    expect(draw({ count: 4 }, LAST_STEP, 'bike').threads).toEqual([
      expect.objectContaining({ isEmpty: true }),
    ])
    expect(draw({}, STEP.prompt).threads).toEqual([])
  })

  it('ties each chosen row to its passage on a wide screen only', () => {
    const setup = { cut: 1, count: 3 } as const
    expect(draw(setup).links).toEqual([])
    expect(draw(setup, 5, 'sunday', FRAMES.wide).links).toHaveLength(3)
  })
})

describe('where the lines start and end', () => {
  const sizes = Object.keys(FRAMES) as (keyof typeof FRAMES)[]

  /** The first point of a path and its last one. `V` gives only the height. */
  const ends = (path = '') => {
    const numbers = (path.match(/-?[\d.]+/g) ?? []).map(Number)
    const [x = NaN, y = NaN] = numbers
    return { x, y, lastX: numbers.at(-2), lastY: numbers.at(-1) }
  }

  it.each(sizes)(
    'takes each thread from its passage to the answer: %s',
    (size) => {
      const picture = draw(
        { cut: 1, count: 2, isSynced: true },
        LAST_STEP,
        'daughter',
        FRAMES[size],
      )
      const { threads, height, prompt } = picture
      expect(threads).toHaveLength(2)
      threads.forEach(({ path }, index) => {
        const seat = prompt.seats[index]
        if (!seat) throw new Error('A thread has no passage')
        const { x, y, lastY } = ends(path)
        const isDown = FRAMES[size].prompt.flow === 'down'
        expect(x).toBeCloseTo(seat.x + seat.width / (isDown ? 1 : 2))
        expect(y).toBeCloseTo(seat.y + seat.height / (isDown ? 2 : 1))
        expect(path).toMatch(/V[\d.]+$/)
        for (const [, across] of path.matchAll(/H([\d.]+)/g))
          expect(Number(across)).toBeLessThan(FRAMES[size].width - 8)
        expect(lastY).toBeCloseTo(height)
      })
    },
  )

  it.each(sizes)('takes the empty one out of the prompt: %s', (size) => {
    const { threads, height, prompt } = draw(
      { count: 4 },
      LAST_STEP,
      'bike',
      FRAMES[size],
    )
    const { x, y, lastY } = ends(threads[0]?.path)
    expect(x).toBeGreaterThan(prompt.box.x)
    expect(x).toBeLessThan(prompt.box.x + prompt.box.width)
    expect(y).toBeCloseTo(prompt.box.y + prompt.box.height)
    expect(lastY).toBeCloseTo(height)
  })

  it('takes each link from its row to its passage', () => {
    const { links, rows, prompt, chosen } = draw(
      { cut: 1, count: 3 },
      STEP.prompt,
      'sunday',
      FRAMES.wide,
    )
    expect(links).toHaveLength(3)
    links.forEach(({ path }, rank) => {
      const row = rows[rank]
      const seat = prompt.seats[rank]
      if (!row || !seat) throw new Error('A link has no row or no passage')
      const { x, y, lastX, lastY } = ends(path)
      expect(x).toBeCloseTo(chosen.x + chosen.width)
      expect(y).toBeCloseTo(row.y + row.height / 2)
      expect(lastX).toBeCloseTo(seat.x)
      expect(lastY).toBeCloseTo(seat.y + seat.height / 2)
    })
  })
})

it('writes on the drawing at 12 pixels or more', () => {
  // The small drawing fills 254 pixels on a 320px page. The other two start at
  // 19 and 40 rem, in rag-path-drawing.tsx.
  const starts = { small: 254, narrow: 19 * 16, wide: 40 * 16 }
  for (const [size, { width }] of Object.entries(FRAMES))
    expect(
      (TEXT.size * starts[size as keyof typeof FRAMES]) / width,
      size,
    ).toBeGreaterThanOrEqual(12)
})
