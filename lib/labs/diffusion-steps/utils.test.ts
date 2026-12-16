import { describe, expect, it } from 'vitest'

import {
  FINISHED,
  MAX_STEPS,
  NOISES,
  PICTURES,
  SHADES,
  SIDE,
  START,
} from '@/lib/labs/diffusion-steps/constants'
import type {
  DiffusionState,
  Ink,
  Kept,
  Noise,
  PictureId,
} from '@/lib/labs/diffusion-steps/types'
import {
  advance,
  choosePair,
  describeGoal,
  describeKept,
  describePicture,
  findTwins,
  goToStep,
  gridAfter,
  inkGrid,
  isFinished,
  noiseLeft,
  pictureFor,
  pressButton,
  readDiffusion,
  showLeft,
} from '@/lib/labs/diffusion-steps/utils'
import { LOCALES } from '@/lib/i18n/constants'
import { labSample } from '@/lib/testing/lab-sample'

const { prompts } = labSample('diffusion-steps', 'foundation-models')
const PAIRS = PICTURES.flatMap((picture) =>
  NOISES.map((noise) => ({ picture, noise })),
)

/** The shade of every cell, read back from the paths. */
const cellsOf = (inks: readonly Ink[]) => {
  const cells = Array.from({ length: SIDE * SIDE }, () => [] as number[])
  for (const { shade, path } of inks)
    for (const run of path.split('z').filter(Boolean)) {
      const [, x, y, width, back] =
        /^M(\d+) (\d+)h(\d+)v1H(\d+)$/.exec(run)?.map(Number) ?? []
      expect(back, run).toBe(x)
      expect((x ?? 0) + (width ?? 99), run).toBeLessThanOrEqual(SIDE)
      for (let at = 0; at < (width ?? 0); at++)
        cells[(y ?? 99) * SIDE + (x ?? 99) + at]?.push(shade)
    }
  return cells
}

/** The middle column of the cells with one tone, in some rows. */
const middleOf = (
  picture: PictureId,
  noise: Noise,
  tone: number,
  rows: readonly [from: number, to: number],
) => {
  const columns = pictureFor(picture, noise).flatMap((item, index) => {
    const y = Math.floor(index / SIDE)
    return item === tone && y >= rows[0] && y <= rows[1] ? [index % SIDE] : []
  })
  return columns.reduce((sum, x) => sum + x, 0) / columns.length
}

const at = (change: Partial<DiffusionState>): DiffusionState => ({
  ...START,
  ...change,
})

describe('noiseLeft', () => {
  it.each([
    [0, '100%'],
    [1, '85%'],
    [5, '44.4%'],
    [10, '19.7%'],
    [14, '10.3%'],
    [15, '8.7%'],
    [30, '0.8%'],
  ])('after %i steps shows %s', (steps, shown) => {
    expect(showLeft(steps)).toBe(shown)
  })

  it('finishes a picture at step 15 and not before', () => {
    expect(noiseLeft(14)).toBeGreaterThan(FINISHED)
    expect(isFinished(14)).toBe(false)
    expect(isFinished(15)).toBe(true)
  })
})

describe('gridAfter', () => {
  it.each(NOISES)('starts from noise %s for both prompts', (noise) => {
    expect(gridAfter('bridge', noise, 0)).toEqual(
      gridAfter('station', noise, 0),
    )
  })

  it('starts from another grid for another noise', () => {
    expect(gridAfter('bridge', 'a', 0)).not.toEqual(gridAfter('bridge', 'b', 0))
  })

  it.each(PAIRS)(
    'has a tone for each cell, always the same: $picture $noise',
    ({ picture, noise }) => {
      const grid = gridAfter(picture, noise, 12)
      expect(grid).toHaveLength(SIDE * SIDE)
      expect(grid.every((tone) => tone >= 0 && tone <= 1)).toBe(true)
      expect(gridAfter(picture, noise, 12)).toEqual(grid)
    },
  )

  it.each(PAIRS)(
    'has as much noise as the reading says at every step: $picture $noise',
    ({ picture, noise }) => {
      const goal = pictureFor(picture, noise)
      const misses = Array.from({ length: MAX_STEPS + 1 }, (_, steps) =>
        gridAfter(picture, noise, steps).reduce(
          (sum, tone, index) => sum + Math.abs(tone - (goal[index] ?? 0)),
          0,
        ),
      )
      for (const [step, miss] of misses.entries())
        expect(miss / (misses[0] ?? 0)).toBeCloseTo(noiseLeft(step))
    },
  )

  // What a lesson may quote, in percent of the cells.
  it.each([
    ['bridge', 'a', 'b', 53],
    ['bridge', 'a', 'c', 50],
    ['bridge', 'b', 'c', 59],
    ['station', 'a', 'b', 48],
    ['station', 'a', 'c', 42],
    ['station', 'b', 'c', 33],
  ] as const)(
    'draws another %s from noise %s and from %s',
    (picture, one, other, percent) => {
      const second = pictureFor(picture, other)
      const changed = pictureFor(picture, one).filter(
        (tone, index) => tone !== second[index],
      )
      const share = changed.length / (SIDE * SIDE)
      expect(share).toBeGreaterThan(0.05)
      expect(Math.round(share * 100)).toBe(percent)
    },
  )
})

describe('the pictures, as their text alternatives say', () => {
  it.each([
    ['a', 'right', 13],
    ['b', 'left', 12],
    ['c', 'right', 15],
  ] as const)('train %s heads %s on deck %i', (noise, side, deck) => {
    const tones = pictureFor('bridge', noise)
    const rows = Array.from({ length: SIDE }, (_, y) =>
      tones.slice(y * SIDE, (y + 1) * SIDE).every((tone) => tone === 1),
    )
    expect(rows.indexOf(true)).toBe(deck)
    const engine = middleOf('bridge', noise, 1, [0, deck - 1])
    expect(engine > SIDE / 2 ? 'right' : 'left').toBe(side)
  })

  it.each([
    ['a', 'left', 'right'],
    ['b', 'right', 'left'],
    ['c', 'right', 'left'],
  ] as const)(
    'station %s is on the %s and its moon on the %s',
    (noise, station, moon) => {
      const side = (middle: number) => (middle > SIDE / 2 ? 'right' : 'left')
      expect(side(middleOf('station', noise, 0, [16, 18]))).toBe(station)
      expect(side(middleOf('station', noise, 0, [1, 4]))).toBe(moon)
    },
  )
})

describe('inkGrid', () => {
  it.each([0, 1, 7, 15, MAX_STEPS])(
    'draws each cell once, in its shade, after %i steps',
    (steps) => {
      for (const { picture, noise } of PAIRS) {
        const grid = gridAfter(picture, noise, steps)
        const inks = inkGrid(grid)
        expect(inks.length).toBeLessThanOrEqual(SHADES)
        const wanted = grid.map((tone) => Math.round(tone * SHADES) / SHADES)
        expect(cellsOf(inks)).toEqual(
          wanted.map((shade) => (shade === 0 ? [] : [shade])),
        )
      }
    },
  )

  it('still shows noise at step 15 and none at step 30', () => {
    for (const { picture, noise } of PAIRS) {
      const clean = inkGrid(pictureFor(picture, noise))
      expect(inkGrid(gridAfter(picture, noise, 15))).not.toEqual(clean)
      expect(inkGrid(gridAfter(picture, noise, MAX_STEPS))).toEqual(clean)
    }
  })

  it('draws nothing for blank paper', () => {
    expect(inkGrid(Array.from({ length: SIDE * SIDE }, () => 0))).toEqual([])
  })
})

describe('the steps', () => {
  it('keeps a picture from step 15, and its cleanest copy', () => {
    expect(goToStep(START, 14).kept).toEqual([])
    const done = goToStep(START, 15)
    expect(done.kept).toEqual([{ picture: 'bridge', noise: 'a', steps: 15 }])
    const cleaner = goToStep(done, 20)
    expect(cleaner.kept).toEqual([{ picture: 'bridge', noise: 'a', steps: 20 }])
    expect(goToStep(cleaner, 16).kept).toEqual(cleaner.kept)
    expect(goToStep(cleaner, 0).kept).toEqual(cleaner.kept)
  })

  it('goes back to the noise with another prompt or another noise', () => {
    const done = goToStep(START, MAX_STEPS)
    const other = choosePair(done, { noise: 'b' })
    expect(other).toEqual({ ...done, noise: 'b', steps: 0 })
    expect(choosePair(other, { picture: 'station' })).toMatchObject({
      picture: 'station',
      noise: 'b',
      steps: 0,
    })
  })

  it('plays to the end in 30 steps and then stops', () => {
    let state = pressButton(START, false)
    expect(state).toEqual({ ...START, isPlaying: true })
    for (let step = 1; step < MAX_STEPS; step++) {
      state = advance(state)
      expect(state).toEqual({ ...START, steps: step, isPlaying: true })
    }
    state = advance(state)
    expect(state).toMatchObject({ steps: MAX_STEPS, isPlaying: false })
    expect(state.kept).toHaveLength(1)
    expect(pressButton(state, false)).toMatchObject({
      steps: 0,
      isPlaying: false,
    })
  })

  it('stops where it is, and keeps the picture only if it is finished', () => {
    const early = pressButton(at({ steps: 9, isPlaying: true }), false)
    expect(early).toEqual(at({ steps: 9 }))
    const late = pressButton(at({ steps: 22, isPlaying: true }), false)
    expect(late).toMatchObject({ steps: 22, isPlaying: false })
    expect(late.kept).toHaveLength(1)
    const left = choosePair(at({ steps: 22, isPlaying: true }), { noise: 'c' })
    expect(left).toMatchObject({ noise: 'c', steps: 0, isPlaying: false })
    expect(left.kept).toHaveLength(1)
  })

  it('ignores a late tick of the clock once the reader takes over', () => {
    const playing = at({ steps: 7, isPlaying: true })
    const taken = [
      pressButton(playing, false),
      goToStep(playing, 3),
      choosePair(playing, { noise: 'b' }),
    ]
    for (const state of taken) expect(advance(state)).toEqual(state)
  })

  it('goes straight to the end when motion is reduced', () => {
    expect(pressButton(START, true)).toMatchObject({
      steps: MAX_STEPS,
      isPlaying: false,
    })
  })
})

const copy = (picture: PictureId, noise: Noise): Kept => ({
  picture,
  noise,
  steps: MAX_STEPS,
})

describe('the goal', () => {
  it('is not met at the start, or with two prompts', () => {
    expect(describeGoal(START.kept, prompts, 'en').reached).toBe(false)
    expect(findTwins([copy('bridge', 'a')])).toBeNull()
    expect(findTwins([copy('bridge', 'a'), copy('station', 'a')])).toBeNull()
  })

  it.each(PICTURES)('is met by any two noises: %s', (picture) => {
    for (const first of NOISES)
      for (const second of NOISES.filter((noise) => noise !== first)) {
        const done = goToStep({ ...START, picture, noise: first }, 15)
        const both = goToStep(choosePair(done, { noise: second }), 15)
        expect(describeGoal(both.kept, prompts, 'en')).toEqual({
          reached: true,
          text: `Compare the two pictures of “${prompts[picture].en}”: one started from noise ${first.toUpperCase()} and the other from noise ${second.toUpperCase()}.`,
        })
      }
  })

  it('keeps the same words when more pictures are finished', () => {
    const kept = [
      copy('station', 'c'),
      copy('bridge', 'a'),
      copy('station', 'a'),
    ]
    const text = describeGoal(kept, prompts, 'es').text
    expect(text).toBe(
      'Compare las dos imágenes de «Una estación de noche»: una empezó en el ruido C y la otra, en el A.',
    )
    const more = [...kept, copy('bridge', 'b'), copy('station', 'b')]
    expect(describeGoal(more, prompts, 'es').text).toBe(text)
  })
})

describe('what the lab says', () => {
  const read = (change: Partial<DiffusionState>, locale: 'es' | 'en' = 'es') =>
    readDiffusion(at(change), prompts, locale)

  it.each([
    [
      0,
      'Esto es ruido puro. El prompt todavía no se nota: el ruido A es el mismo con los dos prompts.',
    ],
    [3, 'Paso 3: queda el 61.4% del ruido. El prompt casi no se nota.'],
    [
      5,
      'Paso 5: queda el 44.4% del ruido. El prompt empieza a notarse: aparecen formas.',
    ],
    [
      14,
      'Paso 14: queda el 10.3% del ruido. La imagen ya se reconoce, aunque todavía tiene ruido.',
    ],
    [
      15,
      'Paso 15: queda el 8.7% del ruido. Esta imagen salió del prompt «Un tren sobre un puente» y del ruido A.',
    ],
  ])('reads step %i', (steps, words) => {
    expect(read({ steps })).toBe(words)
  })

  it('says one thing while it plays, so it is announced once', () => {
    const words = 'Here, each step takes away 15% of the noise that is left.'
    for (const steps of [0, 8, 29])
      expect(read({ steps, isPlaying: true }, 'en')).toBe(words)
  })

  it('compares a finished picture with the others', () => {
    const steps = MAX_STEPS
    const same = copy('bridge', 'a')
    const otherNoise = copy('bridge', 'b')
    const otherPrompt = copy('station', 'a')
    expect(read({ steps, kept: [same] }, 'en')).toMatch(
      /This picture came from the prompt “A train on a bridge” and noise A\.$/,
    )
    expect(read({ steps, kept: [otherPrompt, same] }, 'en')).toMatch(
      /The same noise gave another picture, because this time another prompt/,
    )
    expect(
      read({ steps, kept: [otherPrompt, otherNoise, same] }, 'en'),
    ).toMatch(/this one started from another noise\.$/)
    // A picture with neither in common has nothing to compare.
    expect(read({ steps, kept: [copy('station', 'c'), same] }, 'en')).toMatch(
      / and noise A\.$/,
    )
  })

  it.each(LOCALES)('describes the picture at every step: %s', (locale) => {
    for (const { picture, noise } of PAIRS) {
      const said = [0, 2, 8, 15, MAX_STEPS].map((steps) =>
        describePicture({ picture, noise, steps }, locale),
      )
      expect(new Set(said).size).toBe(said.length)
      expect(said.join()).not.toMatch(/undefined|\{\w+\}/)
    }
  })

  it('gives every finished picture its own words', () => {
    expect(describeKept([], prompts, 'en')).toBe('Finished pictures: none yet.')
    const all = PAIRS.map(({ picture, noise }) => copy(picture, noise))
    const said = describeKept(all, prompts, 'en')
    expect(said).toMatch(
      /^Finished pictures: 6\. “A train on a bridge” with noise A: a steam train/,
    )
    expect(
      new Set(said.split('; ').map((one) => one.split(': ').at(-1))).size,
    ).toBe(all.length)
  })
})
