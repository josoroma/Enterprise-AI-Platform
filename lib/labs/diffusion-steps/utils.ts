import { formatPercent, quote } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  CLEAR_AT,
  DIFFUSION_STEPS_TEXT,
  FINISHED,
  MAX_STEPS,
  REMOVED,
  SCENES,
  SHADES,
  SHOWS_AT,
  SIDE,
} from '@/lib/labs/diffusion-steps/constants'
import type {
  DiffusionState,
  Ink,
  Kept,
  Noise,
  Pair,
  PictureId,
} from '@/lib/labs/diffusion-steps/types'
import type { DiffusionStepsSpec } from '@/lib/labs/schema'
import { seeded } from '@/lib/random/utils'

/** The starting noise: one random tone for each cell, row by row. */
export const noiseGrid = (noise: Noise): number[] => {
  const next = seeded(`diffusion-${noise}`)
  return Array.from({ length: SIDE * SIDE }, () => next())
}

/**
 * The noise decides the picture. How dark it is in each of nine blocks, from 0
 * to 1, gives the places of things, so another noise puts them elsewhere.
 */
const cluesIn = (grid: readonly number[]): number[] => {
  const block = SIDE / 3
  const sums = Array.from({ length: 9 }, () => 0)
  for (const [index, tone] of grid.entries()) {
    const column = Math.floor((index % SIDE) / block)
    const at = Math.floor(index / SIDE / block) * 3 + column
    sums[at] = (sums[at] ?? 0) + tone
  }
  const ranked = [...sums].sort((a, b) => a - b)
  return sums.map((sum) => ranked.indexOf(sum) / 8)
}

const isNear = (x: number, y: number, cx: number, cy: number, reach: number) =>
  Math.hypot(x - cx, y - cy) < reach

/** The tone of one cell: an engine, its coaches and a bridge on arches. */
const drawBridge = (
  clues: readonly number[],
  column: number,
  y: number,
): number => {
  const [a = 0, b = 0, c = 0, d = 0, e = 0, , , h = 0] = clues
  const x = e > 0.5 ? SIDE - 1 - column : column
  const deck = 11 + Math.round(b * 5)
  const front = 14 + Math.round(c * 8)
  const coaches = 1 + Math.round(h * 2)
  const chimney = { x: front - 1, y: deck - 6 }
  const isSmoke =
    isNear(x, y, chimney.x - 1.5, chimney.y - 0.5, 1) ||
    isNear(x, y, chimney.x - 4.5, chimney.y - 1.5, 1.6) ||
    isNear(x, y, chimney.x - 9, chimney.y - 3, 2.3)
  const isEngine =
    (x >= front - 5 && x <= front && y >= deck - 3) ||
    (x >= front - 5 && x <= front - 3 && y >= deck - 5) ||
    (x === chimney.x && y >= chimney.y + 1)
  const fromCoach = front - 7 - x
  const isCoach =
    fromCoach >= 0 &&
    fromCoach < coaches * 6 &&
    fromCoach % 6 < 5 &&
    y >= deck - 4
  if (y < deck && isEngine) return 1
  if (y < deck && isCoach)
    return y === deck - 3 && (fromCoach % 6) % 2 === 1 ? 0 : 0.75
  if (y === deck || y === deck + 1) return 1
  if (y < deck) {
    const hill = 8 + 3 * Math.sin((x + d * 12) / 4)
    return isSmoke ? 0.375 : y > hill + 2 ? 0.25 : 0
  }
  const fromPillar = (x + Math.round(a * 4)) % 8
  const reach = Math.abs(fromPillar - 4.5)
  const arch = deck + 2 + 3 - Math.sqrt(Math.max(0, 9 - reach * reach))
  if (fromPillar < 2 || y < arch) return 0.75
  return y > 21 ? (x % 4 < 2 ? 0.375 : 0.25) : 0
}

/** The tone of one cell: a station with a clock, rails, a moon and stars. */
const drawStation = (
  clues: readonly number[],
  x: number,
  y: number,
): number => {
  const [a = 0, b = 0, , , e = 0] = clues
  const half = b > 0.5 ? 9 : 6
  const middle = Math.min(SIDE - 2 - half, half + 1 + Math.round(a * 11))
  const roof = 7 + Math.round(b * 4)
  const fromMiddle = Math.abs(x - middle)
  const fromClock = Math.max(fromMiddle, Math.abs(y - (roof - 2)))
  const isWall = fromMiddle <= half && y >= roof && y < 19
  const isWindow =
    fromMiddle > 2 &&
    fromMiddle < half - 1 &&
    fromMiddle % 3 < 2 &&
    y >= roof + 3 &&
    y < roof + 6
  const isDoor = fromMiddle <= 1 && y >= 14
  if (fromClock === 1 || (isWall && (isWindow || isDoor))) return 0
  if (y >= roof - 5 && y < roof && fromMiddle <= y - roof + 2 + half) return 1
  if (isWall) return 0.5
  if (y >= 19) return y === 21 ? 1 : y > 21 ? (x % 3 === 0 ? 1 : 0.25) : 0.375
  const moon = { x: middle < SIDE / 2 ? 19 : 4, y: 4 }
  if (isNear(x, y, moon.x, moon.y, 3.2))
    return isNear(x, y, moon.x + 2, moon.y - 1, 2.6) ? 0.75 : 0
  const isOpenSky = fromMiddle > half + 1 || y < roof - 6
  const isStar =
    isOpenSky &&
    y < 15 &&
    !isNear(x, y, moon.x, moon.y, 5) &&
    (x * x * 3 + y * y * 5 + x * y * 7 + Math.round(e * 8)) % 31 === 0
  return isStar ? 0 : 0.75
}

const DRAW = { bridge: drawBridge, station: drawStation }

export const pictureFor = (picture: PictureId, noise: Noise): number[] => {
  const clues = cluesIn(noiseGrid(noise))
  return Array.from({ length: SIDE * SIDE }, (_, index) =>
    DRAW[picture](clues, index % SIDE, Math.floor(index / SIDE)),
  )
}

export const noiseLeft = (steps: number): number => (1 - REMOVED) ** steps

/** What the reader sees after some steps: part picture, part starting noise. */
export const gridAfter = (
  picture: PictureId,
  noise: Noise,
  steps: number,
): number[] => {
  const start = noiseGrid(noise)
  const left = noiseLeft(steps)
  return pictureFor(picture, noise).map(
    (tone, index) => tone * (1 - left) + (start[index] ?? 0) * left,
  )
}

/** One path for each shade, with the equal cells of a row joined. */
export const inkGrid = (grid: readonly number[]): Ink[] => {
  const shades = grid.map((tone) => Math.round(tone * SHADES))
  const paths = Array.from({ length: SHADES + 1 }, () => '')
  let start = 0
  for (let index = 1; index <= shades.length; index++) {
    const shade = shades[start] ?? 0
    if (index % SIDE !== 0 && shades[index] === shade) continue
    const x = start % SIDE
    paths[shade] += `M${x} ${Math.floor(start / SIDE)}h${index - start}v1H${x}z`
    start = index
  }
  // The first shade is the paper, which is already there.
  return paths.flatMap((path, shade) =>
    shade > 0 && path ? [{ shade: shade / SHADES, path }] : [],
  )
}

export const isFinished = (steps: number): boolean =>
  noiseLeft(steps) <= FINISHED

const isSame = (one: Pair, other: Pair): boolean =>
  one.picture === other.picture && one.noise === other.noise

/** Stops, and keeps a copy of the picture if it is finished. */
const rest = (state: DiffusionState): DiffusionState => {
  const { picture, noise, steps, kept } = state
  const still = { ...state, isPlaying: false }
  if (!isFinished(steps)) return still
  const copy = { picture, noise, steps }
  const before = kept.find((item) => isSame(item, copy))
  if (!before) return { ...still, kept: [...kept, copy] }
  // Going back never makes a copy worse.
  return before.steps >= steps
    ? still
    : { ...still, kept: kept.map((item) => (item === before ? copy : item)) }
}

export const goToStep = (
  state: DiffusionState,
  steps: number,
): DiffusionState => rest({ ...state, steps })

/** Another prompt or noise starts from its own noise. */
export const choosePair = (
  state: DiffusionState,
  choice: Partial<Pair>,
): DiffusionState => ({ ...rest(state), ...choice, steps: 0 })

/** One step of "Remove noise". */
export const advance = (state: DiffusionState): DiffusionState => {
  // The clock can tick once more before it hears that the reader took over.
  if (!state.isPlaying) return state
  const steps = state.steps + 1
  return steps < MAX_STEPS ? { ...state, steps } : goToStep(state, MAX_STEPS)
}

/** The button: removes noise, stops, or goes back to the noise at the end. */
export const pressButton = (
  state: DiffusionState,
  isStill: boolean,
): DiffusionState => {
  if (state.isPlaying) return rest(state)
  if (state.steps === MAX_STEPS) return goToStep(state, 0)
  return isStill ? goToStep(state, MAX_STEPS) : { ...state, isPlaying: true }
}

/** The first two copies that share a prompt. Later ones do not change it. */
export const findTwins = (
  kept: readonly Kept[],
): readonly [Kept, Kept] | null => {
  for (const [index, second] of kept.entries()) {
    const first = kept
      .slice(0, index)
      .find(({ picture }) => picture === second.picture)
    if (first) return [first, second]
  }
  return null
}

export const nameNoise = (noise: Noise): string => noise.toUpperCase()

export const showLeft = (steps: number): string =>
  formatPercent(noiseLeft(steps), 1)

/** One or two sentences about what is on screen now. */
export const readDiffusion = (
  { picture, noise, steps, isPlaying, kept }: DiffusionState,
  prompts: DiffusionStepsSpec['prompts'],
  locale: Locale,
): string => {
  const text = DIFFUSION_STEPS_TEXT
  if (isPlaying)
    return fillText(text.readPlaying[locale], {
      removed: formatPercent(REMOVED),
    })
  if (steps === 0)
    return fillText(text.readStart[locale], { noise: nameNoise(noise) })
  const ending = () => {
    if (steps < SHOWS_AT) return text.hintFaint
    if (steps < CLEAR_AT) return text.hintShapes
    if (!isFinished(steps)) return text.hintClear
    const others = kept.filter((item) => !isSame(item, { picture, noise }))
    if (others.some((item) => item.picture === picture))
      return text.readOtherNoise
    if (others.some((item) => item.noise === noise)) return text.readOtherPrompt
    return text.readFinished
  }
  const step = fillText(text.readStep[locale], {
    step: steps,
    left: showLeft(steps),
  })
  const what = fillText(ending()[locale], {
    prompt: quote(prompts[picture][locale], locale),
    noise: nameNoise(noise),
  })
  return `${step} ${what}`
}

export const describeGoal = (
  kept: readonly Kept[],
  prompts: DiffusionStepsSpec['prompts'],
  locale: Locale,
): { reached: boolean; text: string } => {
  const twins = findTwins(kept)
  if (!twins) return { reached: false, text: DIFFUSION_STEPS_TEXT.goal[locale] }
  const [first, second] = twins
  return {
    reached: true,
    text: fillText(DIFFUSION_STEPS_TEXT.goalMet[locale], {
      prompt: quote(prompts[first.picture][locale], locale),
      first: nameNoise(first.noise),
      second: nameNoise(second.noise),
    }),
  }
}

/** The text alternative of the picture. */
export const describePicture = (
  { picture, noise, steps }: Kept,
  locale: Locale,
): string => {
  const text = DIFFUSION_STEPS_TEXT
  const wording = () => {
    if (steps === 0) return text.altNoise
    if (steps < SHOWS_AT) return text.altFaint
    return isFinished(steps) ? text.altFinished : text.altShapes
  }
  return fillText(wording()[locale], {
    noise: nameNoise(noise),
    step: steps,
    steps: MAX_STEPS,
    scene: SCENES[picture][noise][locale],
  })
}

/** The text alternative of the finished pictures. */
export const describeKept = (
  kept: readonly Kept[],
  prompts: DiffusionStepsSpec['prompts'],
  locale: Locale,
): string =>
  kept.length === 0
    ? DIFFUSION_STEPS_TEXT.altNone[locale]
    : fillText(DIFFUSION_STEPS_TEXT.altKept[locale], {
        count: kept.length,
        list: kept
          .map(({ picture, noise }) =>
            fillText(DIFFUSION_STEPS_TEXT.altPair[locale], {
              prompt: quote(prompts[picture][locale], locale),
              noise: nameNoise(noise),
              scene: SCENES[picture][noise][locale],
            }),
          )
          .join('; '),
      })
