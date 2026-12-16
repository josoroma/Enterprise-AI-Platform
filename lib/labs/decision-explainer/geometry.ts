import { CHARACTER, DRAWING } from '@/lib/labs/decision-explainer/constants'
import type {
  Caption,
  Drawing,
  FactRow,
  Frame,
  Guess,
  Input,
  Label,
  NameLine,
  Reasons,
  Scan,
  Staircase,
  Step,
  Values,
} from '@/lib/labs/decision-explainer/types'
import {
  changedInputs,
  guessRange,
  missingPoints,
  pointsOf,
  pointsRange,
} from '@/lib/labs/decision-explainer/utils'
import { clamp } from '@/lib/labs/numbers'
import { wrapLines } from '@/lib/labs/text'

/** The words the drawing shows, already in the language of the page. */
export type DrawingWords = {
  nameOf: (input: Input) => string
  valueOf: (input: Input) => string
  /** The same, with what it was before the reader changed it. */
  changeOf: (input: Input) => string
  pointsOf: (input: Input) => string
  guessOf: (input: Input) => string
  enough: string
  score: string
  short: string
  outcome: string
}

type Span = { from: number; to: number }

/** Places on a scale that spans the inside of the box. */
export const scaleIn = (
  { from, to }: Span,
  left: number,
  right: number,
): ((points: number) => number) => {
  const unit = (right - left) / (to - from)
  return (points) => left + (points - from) * unit
}

/**
 * Everywhere the staircase can get to, whatever the reader changes. The scale
 * never moves, so a change only moves what it changed.
 */
export const stairSpan = (
  inputs: readonly Input[],
  threshold: number,
): Span => {
  const walk = (pick: (range: { low: number; high: number }) => number) =>
    inputs.reduce<number[]>(
      (sums, input) => [...sums, (sums.at(-1) ?? 0) + pick(pointsRange(input))],
      [0],
    )
  return {
    from: Math.min(...walk(({ low }) => low)),
    to: Math.max(threshold, ...walk(({ high }) => high)),
  }
}

/** Everywhere a guess can get to from an axis they all share. */
export const guessSpan = (inputs: readonly Input[]): Span => {
  const ends = inputs.flatMap((input) => {
    const { low, high } = pointsRange(input)
    const guesses = [guessRange(low), guessRange(high)]
    return guesses.flatMap(({ from, to }) => [from, to])
  })
  return { from: Math.min(0, ...ends), to: Math.max(0, ...ends) }
}

/** Holds the value to the last word of its name while the name wraps. */
const GLUE = '␣'

/**
 * A name in as few lines as it needs, with its value at the end in bold. When
 * it does not fit the name is cut and not the value, because the control has
 * the full name.
 */
export const nameLines = (
  label: string,
  value: string,
  characters: number,
): NameLine[] => {
  const most = DRAWING.nameLines
  const words = label.split(/\s+/)
  const glued = wrapLines(
    [
      ...words.slice(0, -1),
      [words.at(-1), ...value.split(/\s+/)].join(GLUE),
    ].join(' '),
    characters,
    most,
  ).map((line): NameLine => {
    const [text = '', ...rest] = line.split(GLUE)
    return { text, value: rest.length > 0 ? rest.join(' ') : null }
  })
  const last = glued.at(-1)
  const size = (last?.text.length ?? 0) + 1 + (last?.value?.length ?? 0)
  if (last?.value === value && size <= characters) return glued
  return [
    ...wrapLines(label, characters, most - 1).map((text) => ({
      text,
      value: null,
    })),
    { text: '', value: wrapLines(value, characters, 1)[0] ?? '' },
  ]
}

/** About how wide a text is. Regular and bold differ by less than a pixel. */
export const textWidth = (text: string, fontSize: number): number =>
  [...text].reduce(
    (width, character) =>
      width +
      CHARACTER[
        character === ' '
          ? 'space'
          : /[\d+−]/.test(character)
            ? 'digit'
            : 'letter'
      ],
    0,
  ) * fontSize

/** As far to the right as a text can start inside the box. */
const lastPlace = (width: number, frame: Frame): number =>
  frame.width - DRAWING.wall - DRAWING.margin - width

/**
 * After a bar, with twice the margin from the wall, or before it. Where it
 * fits on neither side like that, after the bar with the least margin.
 */
const labelBeside = (
  text: string,
  left: number,
  right: number,
  frame: Frame,
): Label => {
  const { gap, margin, wall } = DRAWING
  const width = textWidth(text, frame.fontSize)
  const last = lastPlace(width, frame)
  const isTight = last - margin < right + margin
  const isBefore = isTight && left - gap - width >= frame.box + wall + margin
  return {
    x: isBefore
      ? left - gap
      : Math.min(isTight ? last : last - margin, right + gap),
    width,
    text,
    isBefore,
  }
}

/** Centered on a place, and moved only as much as the box needs. */
const centerOn = (at: number, text: string, frame: Frame): Caption => {
  const half = textWidth(text, frame.fontSize) / 2 + DRAWING.margin
  const first = frame.box + DRAWING.wall + half
  const last = frame.width - DRAWING.wall - half
  return { x: clamp(at, first, last), text }
}

const sideOf = (input: Input, points: number): 1 | -1 =>
  points < 0 || (input.kind === 'number' && input.weight < 0) ? -1 : 1

const middleOf = (at: number, frame: Frame): number =>
  DRAWING.wall / 2 + DRAWING.header + (at + 0.5) * frame.row

const placeRows = (
  inputs: readonly Input[],
  values: Values,
  frame: Frame,
  words: DrawingWords,
): FactRow[] => {
  const changed = changedInputs(inputs, values)
  return inputs.map((input, at) => ({
    id: input.id,
    y: middleOf(at, frame),
    lines: nameLines(
      words.nameOf(input),
      words[frame.showsBefore ? 'changeOf' : 'valueOf'](input),
      frame.characters,
    ),
    isChanged: changed.includes(input),
  }))
}

const insideOf = (frame: Frame): [left: number, right: number] => [
  frame.box + DRAWING.inset,
  frame.width - DRAWING.inset,
]

const buildStairs = (
  inputs: readonly Input[],
  threshold: number,
  values: Values,
  frame: Frame,
  words: DrawingWords,
): Staircase => {
  const place = scaleIn(stairSpan(inputs, threshold), ...insideOf(frame))
  let sum = 0
  const steps = inputs.map((input, at): Step => {
    const points = pointsOf(input, values)
    const x = place(sum)
    const ghost = place(sum + missingPoints(input, values))
    sum += points
    const end = place(sum)
    return {
      id: input.id,
      y: middleOf(at, frame),
      x,
      width: Math.abs(end - x),
      side: sideOf(input, points),
      missing: ghost - x,
      end,
      label: labelBeside(
        words.pointsOf(input),
        Math.min(x, end),
        Math.max(x, end, ghost),
        frame,
      ),
    }
  })
  const zero = place(0)
  const score = place(sum)
  const enough = place(threshold)
  const inside = textWidth(words.score, frame.fontSize) + 1.25 * DRAWING.gap
  const isInside = score - zero >= inside
  return {
    steps,
    zero,
    threshold: { x: enough, label: centerOn(enough, words.enough, frame) },
    total: {
      y: middleOf(inputs.length, frame),
      x: Math.min(zero, score),
      width: Math.abs(score - zero),
      label: {
        x: isInside ? zero + DRAWING.gap : Math.max(zero, score) + DRAWING.gap,
        text: words.score,
      },
      isInside,
      short:
        sum < threshold
          ? {
              from: score,
              to: enough,
              label: centerOn((score + enough) / 2, words.short, frame),
            }
          : null,
    },
  }
}

const buildScan = (
  inputs: readonly Input[],
  values: Values,
  frame: Frame,
  words: DrawingWords,
): Scan => {
  const { guessRoom, bar } = frame
  const [left, right] = insideOf(frame)
  const place = scaleIn(guessSpan(inputs), left, right - guessRoom)
  const axis = place(0)
  return {
    axis,
    guesses: inputs.map((input, at): Guess => {
      const middle = middleOf(at, frame)
      const missing = missingPoints(input, values)
      const points = pointsOf(input, values)
      const { from, to } = guessRange(missing || points)
      const [near, far] = points < 0 ? [to, from] : [from, to]
      const text = words.guessOf(input)
      const width = textWidth(text, frame.fontSize)
      return {
        id: input.id,
        y: guessRoom ? middle : middle - bar / 2 + 1,
        side: sideOf(input, points),
        sure: Math.abs(place(near) - axis),
        soft: Math.abs(place(far) - place(near)),
        isMissing: missing > 0,
        label: {
          x: guessRoom ? right : Math.min(axis + 4, lastPlace(width, frame)),
          y: guessRoom ? middle : middle + bar / 2 + 1,
          width,
          text,
          isBefore: guessRoom > 0,
        },
      }
    }),
  }
}

/** A strip of paper with its lower edge torn. It hangs from 0, 0. */
export const tornPaper = (width: number): string => {
  const { slip, tear } = DRAWING
  const teeth = Math.round(width / (2 * tear))
  const half = width / teeth / 2
  const edge = `l${-half} ${-tear}l${-half} ${tear}`
  return `M0 0H${width}V${slip - 2}${edge.repeat(teeth)}Z`
}

/** One state of the box in one size. */
export const drawBox = (
  { inputs, threshold }: { inputs: readonly Input[]; threshold: number },
  { values, reasons }: { values: Values; reasons: Reasons },
  frame: Frame,
  words: DrawingWords,
): Drawing => {
  const { wall, header, foot, slip, stamp } = DRAWING
  const box = {
    x: frame.box + wall / 2,
    y: wall / 2,
    width: frame.width - frame.box - wall,
    height: header + inputs.length * frame.row + foot,
  }
  const bottom = box.y + box.height
  const paper = textWidth(words.outcome, 1.15 * frame.fontSize) + stamp
  return {
    frame,
    height: bottom + slip,
    box,
    rows: placeRows(inputs, values, frame, words),
    foot: middleOf(inputs.length, frame),
    staircase:
      reasons === 'exact'
        ? buildStairs(inputs, threshold, values, frame, words)
        : null,
    scan:
      reasons === 'approximate'
        ? buildScan(inputs, values, frame, words)
        : null,
    slip: {
      x: Math.min(
        box.x + box.width / 2 - paper / 2,
        frame.width - wall - paper,
      ),
      y: bottom,
      width: paper,
      path: tornPaper(paper),
      text: words.outcome,
    },
  }
}
