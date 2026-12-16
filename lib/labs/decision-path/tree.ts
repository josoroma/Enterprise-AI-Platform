import type { Locale } from '@/lib/i18n/types'
import {
  CHARACTER_WIDTHS,
  COMMON_WIDTH,
  OVER,
} from '@/lib/labs/decision-path/constants'
import type {
  Answer,
  BranchLook,
  EndLook,
  Frame,
  PathState,
  PlacedBranch,
  PlacedEnd,
  PlacedQuestion,
  PlacedPiece,
  Point,
  Question,
  QuestionLook,
  Run,
  Spec,
  Tree,
  TreeView,
} from '@/lib/labs/decision-path/types'
import { reachableFrom, walk, walkNow } from '@/lib/labs/decision-path/utils'
import { wrapLines } from '@/lib/labs/text'

/** Nothing can be measured before the page is drawn, so this is an estimate. */
export const widthOf = (text: string, fontSize: number): number =>
  fontSize *
  [...text].reduce(
    (sum, character) =>
      sum +
      (CHARACTER_WIDTHS.find(([kind]) => kind.includes(character))?.[1] ??
        COMMON_WIDTH),
    0,
  )

/** The fewest lines that fit in a place this wide, with every word whole. */
const linesFor = (text: string, room: number, fontSize: number): string[] =>
  Array.from({ length: text.length }, (_, less) =>
    wrapLines(text, text.length + 1 - less, text.length),
  ).find((lines) => lines.every((line) => widthOf(line, fontSize) <= room)) ?? [
    text,
  ]

/** One line, cut short if it has to be. The button has the whole answer. */
const clip = (text: string, room: number, fontSize: number): string => {
  if (widthOf(text, fontSize) <= room) return text
  const cuts = Array.from(
    { length: text.length },
    (_, less) => `${text.slice(0, text.length - 1 - less).trimEnd()}…`,
  )
  return cuts.find((cut) => widthOf(cut, fontSize) <= room) ?? ''
}

type Place = { id: string; level: number }

/** The places on one line of the drawing, from left to right. */
type Row = Place[]

const isEnd = ({ ends }: Spec, id: string): boolean =>
  ends.some((end) => end.id === id)

/**
 * The first end a place leads to. Lessons list their ends from the lightest to
 * the heaviest, and the drawing keeps that order from top to bottom.
 */
const firstEnd = (spec: Spec, id: string): number =>
  Math.min(
    ...reachableFrom(spec, id)
      .filter((place) => isEnd(spec, place))
      .map((place) => spec.ends.findIndex((end) => end.id === place)),
  )

const childrenOf = (spec: Spec, question: Question): string[] =>
  question.answers
    .map(({ to }) => to)
    .sort((a, b) => firstEnd(spec, a) - firstEnd(spec, b))

/**
 * A row for each end. A question shares the row of the first end it leads to,
 * so leaving is going straight on and staying is going one step down.
 */
const layRows = (spec: Spec, place: Place, sharesRows: boolean): Row[] => {
  const question = spec.questions.find(({ id }) => id === place.id)
  if (!question) return [[place]]
  const [first = [], ...others] = childrenOf(spec, question).map((id) =>
    layRows(spec, { id, level: place.level + 1 }, sharesRows),
  )
  const [beside = [], ...below] = first
  return [
    ...(sharesRows || beside.length === 1
      ? [[place, ...beside], ...below]
      : [[place], ...first]),
    ...others.flat(),
  ]
}

/** A row with its place, and how far it goes up and down from its line. */
type PlacedRow = {
  places: Row
  /** The height of the name at its end. */
  name: number
  up: number
  down: number
  /** It starts with a question, one step down from the one before. */
  isStep: boolean
  isCrowded: boolean
  top: number
  y: number
  bottom: number
}

/** An answer, where it leaves from and where its line can be written on. */
type Link = {
  from: Place
  answer: Answer
  text: string
  isExit: boolean
  isStraight: boolean
  /** From the center of the question to the start of the text. */
  lead: number
}

const linkAll = (
  spec: Spec,
  rows: Row[],
  { radius, corner }: Frame,
  locale: Locale,
): Link[] =>
  spec.questions.flatMap(({ id, answers }) => {
    const row = rows.find((places) => places.some((place) => place.id === id))
    const from = row?.find((place) => place.id === id)
    return answers.flatMap((answer) => {
      if (!from) return []
      const isStraight = !!row?.some((place) => place.id === answer.to)
      return [
        {
          from,
          answer,
          text: answer.label[locale],
          isExit: isEnd(spec, answer.to),
          isStraight,
          lead: isStraight ? radius + 6 : corner + 5,
        },
      ]
    })
  })

const sum = (values: readonly number[]): number =>
  values.reduce((total, value) => total + value, 0)

/** The center of the questions of each level, and where the ends are. */
const placeColumns = (links: Link[], frame: Frame) => {
  const { left, radius, fontSize, step, span, tail } = frame
  const deepest = Math.max(...links.map(({ from }) => from.level))
  const levels = Array.from({ length: deepest }, (_, level) => level)
  const columnsWith = (gaps: readonly number[]) =>
    [...levels, deepest].map((level) => left + sum(gaps.slice(0, level)))

  if (frame.endsAt === null) {
    const gap = Math.min(step, span / Math.max(deepest, 1))
    const columns = columnsWith(levels.map(() => gap))
    return { columns, endsAt: left + deepest * gap + radius + tail }
  }

  // An answer is written on its line, so each step is as long as its answers.
  const { endsAt } = frame
  const needOf = ({ text, lead }: Link) => lead + widthOf(text, fontSize)
  const needs = levels.map((level) =>
    Math.max(
      2 * radius + 10,
      ...links
        .filter(({ from, isExit }) => !isExit && from.level === level)
        .map((link) => needOf(link) + radius + 6),
    ),
  )
  const exits = links.filter(({ isExit }) => isExit)
  const longest = Array.from({ length: step }, (_, less) => step - less)
    .map((least) => columnsWith(needs.map((need) => Math.max(need, least))))
    .find((columns) =>
      exits.every(
        (link) => (columns[link.from.level] ?? 0) + needOf(link) + 12 <= endsAt,
      ),
    )
  const squeeze = Math.min((endsAt - left - 5 * radius) / sum(needs), 1)
  return {
    columns: longest ?? columnsWith(needs.map((need) => need * squeeze)),
    endsAt,
  }
}

/**
 * The lines of one question. Branches that go down share the first part of
 * their way, so that part is drawn once, for all of them. The last one has the
 * end of the way for itself, in one piece.
 */
const placePieces = (
  from: Point,
  children: ({ id: string } & Point)[],
  corner: number,
): PlacedPiece[] => {
  const straight = children.filter(({ y }) => y === from.y)
  const below = children.filter(({ y }) => y !== from.y)
  return [
    ...straight.map(({ id, x }) => ({
      id,
      path: `M${from.x} ${from.y}H${x}`,
      branches: [id],
      joint: null,
    })),
    ...below.flatMap(({ id, x, y }, index) => {
      const before = below[index - 1]
      const top = before ? before.y - corner : from.y
      const bend = y - corner
      const through = below.map((child) => child.id)
      const branches = through.slice(index)
      const joint = before
        ? { x: from.x, y: top, branches: through.slice(index - 1) }
        : null
      const down = `M${from.x} ${top}V${bend}`
      const across = `${turn(corner)}H${x}`
      return branches.length === 1
        ? [{ id, path: `${down}${across}`, branches, joint }]
        : [
            { id: `${id}-down`, path: down, branches, joint },
            {
              id,
              path: `M${from.x} ${bend}${across}`,
              branches: [id],
              joint: null,
            },
          ]
    }),
  ]
}

/** From going down to going right. */
const turn = (corner: number): string => `q0 ${corner} ${corner} ${corner}`

/** Places the whole tree once. What changes with each answer is how it looks. */
export const placeTree = (spec: Spec, frame: Frame, locale: Locale): Tree => {
  const { width, radius, corner, fontSize, leading, mark, labelGap } = frame
  const [root] = spec.questions
  const rows = root
    ? layRows(spec, { id: root.id, level: 0 }, frame.sharesRows)
    : []
  const links = linkAll(spec, rows, frame, locale)
  const { columns, endsAt } = placeColumns(links, frame)
  const linkTo = (id: string) => links.find(({ answer }) => answer.to === id)
  const xOf = ({ id, level }: Place) =>
    isEnd(spec, id) ? endsAt : (columns[level] ?? 0)
  const nameX = endsAt + frame.textGap

  const linesOf = (id: string): string[] => {
    const end = spec.ends.find((item) => item.id === id)
    return end ? linesFor(end.label[locale], width - nameX - 1, fontSize) : []
  }
  /** Where an answer starts and ends, if all of it is on its line. */
  const spanOf = ({ from, lead, text }: Link) => {
    const left = (columns[from.level] ?? 0) + lead
    return { left, right: left + widthOf(text, fontSize) }
  }
  // Over the name there is more room: the answer can also start before it.
  const overName = (link: Link | undefined) => {
    if (!link?.isExit) return null
    const { left, right } = spanOf(link)
    if (right + 1 <= endsAt) return null
    const text = clip(link.text, width - 1 - left, fontSize)
    return { text, x: Math.min(nameX, width - 1 - widthOf(text, fontSize)) }
  }

  const sized = rows.map((row) => {
    const last = row.at(-1)?.id ?? ''
    const over = overName(linkTo(last))
    const above = over ? OVER.height : 0
    const name = linesOf(last).length * leading
    const height = Math.max(above + name + frame.rowGap, frame.minRow)
    const incoming = frame.sharesRows ? undefined : linkTo(row[0]?.id ?? '')
    const isStep = !!incoming && !incoming.isExit
    return {
      places: row,
      name,
      up: (height + above) / 2,
      down: (height - above) / 2,
      isStep,
      // Its answer can reach the names, or its cross what is over one of them.
      isCrowded:
        isStep &&
        spanOf(incoming).right > (over ? over.x - 2 * mark - 8 : endsAt),
    }
  })
  const placed = sized.reduce<PlacedRow[]>((all, row, index) => {
    // The answer of a step is above its row, clear of the line before it. A
    // crowded one gets a line of its own.
    const clear = labelGap.step + 1.6 * fontSize
    const missing = clear - row.up - (sized[index - 1]?.down ?? 0)
    const space = row.isCrowded ? leading - 1 : Math.max(missing, 0)
    const top = (all.at(-1)?.bottom ?? frame.edge) + (row.isStep ? space : 0)
    return [
      ...all,
      { ...row, top, y: top + row.up, bottom: top + row.up + row.down },
    ]
  }, [])
  const rowOf = (id: string) =>
    placed.find(({ places }) => places.some((place) => place.id === id))
  const placeOf = (id: string) => {
    const row = rowOf(id)
    const place = row?.places.find((item) => item.id === id)
    return { id, x: place ? xOf(place) : 0, y: row?.y ?? 0 }
  }

  return {
    frame,
    height: (placed.at(-1)?.bottom ?? 0) + frame.edge,
    questions: spec.questions.map(({ id }, index): PlacedQuestion => {
      const { x, y } = placeOf(id)
      return { id, number: index + 1, x, y }
    }),
    ends: spec.ends.map(({ id }): PlacedEnd => {
      const { x, y } = placeOf(id)
      const height = Math.max((rowOf(id)?.name ?? 0) + 7, frame.minBox)
      return {
        id,
        x,
        y,
        box: { y: y - height / 2, height },
        lines: linesOf(id),
      }
    }),
    branches: links.map((link): PlacedBranch => {
      const { answer, isExit, isStraight } = link
      const from = placeOf(link.from.id)
      const to = placeOf(answer.to)
      const row = rowOf(answer.to)
      const over = overName(link)
      const { left } = spanOf(link)
      const limit = frame.sharesRows ? to.x - radius - 4 : width - 2 * mark - 5
      const label = over
        ? { ...over, y: to.y - (row?.name ?? 0) / 2 - OVER.gap }
        : {
            text: isExit ? link.text : clip(link.text, limit - left, fontSize),
            x: left,
            y: isExit
              ? to.y - labelGap.exit
              : row?.isCrowded
                ? row.top - 2
                : to.y - labelGap.step,
          }
      const afterText = left + widthOf(label.text, fontSize) + mark + 4
      const lineStart = from.x + (isStraight ? radius : corner)
      const lineEnd = to.x - (isExit ? 0 : radius)
      const middle = (lineStart + lineEnd) / 2
      const isClear = !over && afterText < lineEnd - 2 * mark
      return {
        id: answer.to,
        from: link.from.id,
        path: isStraight
          ? `M${from.x} ${from.y}H${to.x}`
          : `M${from.x} ${from.y}V${to.y - corner}${turn(corner)}H${to.x}`,
        label,
        gate:
          isExit || frame.sharesRows
            ? { x: isClear ? Math.max(middle, afterText) : middle, y: to.y }
            : { x: afterText, y: label.y - fontSize * 0.45 },
      }
    }),
    pieces: spec.questions.flatMap((question) =>
      placePieces(
        placeOf(question.id),
        childrenOf(spec, question).map(placeOf),
        corner,
      ),
    ),
  }
}

/** Marks of cases that share an end lie one on another, like coins in a row. */
const placeMarks = (end: Point, count: number, frame: Frame): Point[] => {
  const gap = count > 1 ? Math.min(frame.mark * 1.4, 16 / (count - 1)) : 0
  return Array.from({ length: count }, (_, index) => ({
    x: end.x - index * gap,
    y: end.y,
  })).reverse()
}

/** Down from a joint, from one width to another, with an S on each side. */
const narrowDown = (
  { x, y }: Point,
  above: number,
  below: number,
  length: number,
): string => {
  const middle = y + length / 2
  const [left, right] = [x - above / 2, x + above / 2]
  const [lowLeft, lowRight] = [x - below / 2, x + below / 2]
  return [
    `M${left} ${y}`,
    `C${left} ${middle} ${lowLeft} ${middle} ${lowLeft} ${y + length}`,
    `H${lowRight}`,
    `C${lowRight} ${middle} ${right} ${middle} ${right} ${y}Z`,
  ].join('')
}

/** The one that counts most comes first, for a piece that branches share. */
const LOOKS: readonly BranchLook[] = [
  'taken',
  'open',
  'closed',
  'ahead',
  'aside',
]

/** How the tree looks with the answers given so far. */
export const viewTree = (
  spec: Spec,
  state: PathState,
  { frame, height, questions, ends, branches, pieces }: Tree,
): TreeView => {
  const { passed, open, end } = walkNow(spec, state)
  const taken = passed.map(({ answer }) => answer.to)
  const crossed = passed.map(({ question }) => question.id)
  const possible = reachableFrom(spec, open?.id ?? end?.id ?? '')
  const missed = state.missed.flatMap(
    (answer) => open?.answers.find(({ id }) => id === answer)?.to ?? [],
  )
  const lookOf = ({ id, from }: PlacedBranch): BranchLook => {
    if (taken.includes(id)) return 'taken'
    if (from === open?.id) return missed.includes(id) ? 'closed' : 'open'
    return possible.includes(from) ? 'ahead' : 'aside'
  }
  const solvedWalks = spec.cases
    .filter(({ id }) => state.solved.includes(id))
    .map((item) => walk(spec, item, item.path.length))
  const wentThrough = (ids: readonly string[]): number =>
    solvedWalks.filter((item) =>
      item.passed.some(({ answer }) => ids.includes(answer.to)),
    ).length
  const { base, perCase, taper } = frame.stream
  const widthOfAll = (ids: readonly string[]): number => {
    const count = wentThrough(ids)
    return count ? base + perCase * count : 0
  }

  const latest = branches.find(
    ({ id }) => id === (missed.at(-1) ?? taken.at(-1)),
  )
  const key = [state.current, taken.length, state.missed.length].join('-')
  const run: Run | null = latest
    ? { id: key, path: latest.path, returns: missed.length > 0 }
    : null

  return {
    frame,
    height,
    run,
    questions: questions.map((question) => ({
      ...question,
      look: ((): QuestionLook => {
        if (crossed.includes(question.id)) return 'passed'
        if (question.id === open?.id) return 'open'
        return possible.includes(question.id) ? 'ahead' : 'aside'
      })(),
    })),
    ends: ends.map((place) => ({
      ...place,
      look: ((): EndLook => {
        if (place.id === end?.id) return 'reached'
        return possible.includes(place.id) ? 'ahead' : 'aside'
      })(),
      marks: placeMarks(place, wentThrough([place.id]), frame),
    })),
    branches: branches.map((branch) => ({ ...branch, look: lookOf(branch) })),
    pieces: pieces.map(({ id, path, branches: through, joint }) => {
      const looks = branches
        .filter((branch) => through.includes(branch.id))
        .map(lookOf)
      const width = widthOfAll(through)
      // When nobody goes on, the branch takes it all and no tip is left.
      const above = joint && width ? widthOfAll(joint.branches) : 0
      return {
        id,
        path,
        band: through.length > 1 ? `${path}v1` : path,
        look: LOOKS.find((look) => looks.includes(look)) ?? 'aside',
        width,
        taper: joint ? narrowDown(joint, above, width, taper) : null,
      }
    }),
  }
}
