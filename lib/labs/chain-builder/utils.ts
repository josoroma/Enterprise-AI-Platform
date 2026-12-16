import { formatNumber, upperFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  CHAIN_BUILDER_TEXT,
  CORNERS,
  EDGES,
  ENTRY,
  KIN,
  MARK_SIZE,
  MARK_TEXT,
  MAX_LINKS,
} from '@/lib/labs/chain-builder/constants'
import type {
  ChainBuilderView,
  ChainConnector,
  ChainDrawing,
  ChainForm,
  ChainFrame,
  ChainMark,
  ChainOrder,
  ChainRun,
  ChainState,
  ChainText,
  DrawnLink,
  DrawnPiece,
  Point,
} from '@/lib/labs/chain-builder/types'
import { round } from '@/lib/labs/numbers'
import type { ChainBuilderSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'

/** What leaves a connector, or undefined when it does not take what arrives. */
export const passThrough = (
  connector: ChainConnector,
  form: string,
): string | undefined => connector.steps.find(({ from }) => from === form)?.to

/** What a connector makes of this kind of form, whichever one it is. */
export const givesFor = (
  connector: ChainConnector,
  forms: readonly ChainForm[],
  form: string,
): ChainMark[] => {
  const marks = new Map(forms.map(({ id, mark }) => [id, mark]))
  const kindOf = (id: string) => {
    const mark = marks.get(id)
    return mark && (KIN[mark] ?? mark)
  }
  return [
    ...new Set(
      connector.steps
        .filter(({ from }) => kindOf(from) === kindOf(form))
        .flatMap(({ to }) => marks.get(to) ?? []),
    ),
  ]
}

/**
 * A connector can take a photo and still refuse this one, because the job asks
 * for something else. Then "it does not take photos" would be false.
 */
export const takesLookalike = (
  connector: ChainConnector,
  forms: readonly ChainForm[],
  form: string,
): boolean =>
  passThrough(connector, form) === undefined &&
  givesFor(connector, forms, form).length > 0

/** Every chain of connectors that turns one form into another, shortest first. */
export const findChains = (
  connectors: readonly ChainConnector[],
  from: string,
  to: string,
): string[][] => {
  const walk = (form: string, chain: string[]): string[][] => {
    if (form === to && chain.length > 0) return [chain]
    if (chain.length === MAX_LINKS) return []
    return connectors.flatMap((connector) => {
      const next = passThrough(connector, form)
      return next ? walk(next, [...chain, connector.id]) : []
    })
  }
  return walk(from, []).sort((a, b) => a.length - b.length)
}

/** Sends the piece along a chain until one connector has no use for it. */
export const runChain = (
  chain: readonly ChainConnector[],
  forms: readonly ChainForm[],
  from: string,
): ChainRun => {
  const passed: ChainRun['forms'] = [from]
  let form = from
  for (const [at, connector] of chain.entries()) {
    const next = passThrough(connector, form)
    if (next === undefined)
      return {
        forms: passed,
        stop: takesLookalike(connector, forms, form)
          ? { at, reason: 'unhelpful', gives: givesFor(connector, forms, form) }
          : { at, reason: 'refused' },
      }
    passed.push(next)
    form = next
  }
  return { forms: passed, stop: null }
}

const lastOf = ({ forms }: ChainRun): string => forms.at(-1) ?? forms[0]

const isDone = (run: ChainRun, to: string): boolean =>
  run.stop === null && lastOf(run) === to

const orderOf = ({ orders }: ChainBuilderSpec, id: string): ChainOrder => {
  const order = orders.find((item) => item.id === id) ?? orders[0]
  if (!order) throw new Error('A chain needs at least one job')
  return order
}

const formOf = ({ forms }: ChainBuilderSpec, id: string): ChainForm => {
  const form = forms.find((item) => item.id === id)
  if (!form) throw new Error(`There is no form called ${id}`)
  return form
}

/** The job on screen, its chain and what that chain does to the piece. */
export const readChain = (spec: ChainBuilderSpec, state: ChainState) => {
  const order = orderOf(spec, state.order)
  const chain = (state.chains[order.id] ?? []).flatMap((id) =>
    spec.connectors.filter((connector) => connector.id === id),
  )
  const run = runChain(chain, spec.forms, order.from)
  return {
    order,
    chain,
    run,
    current: formOf(spec, lastOf(run)),
    isDone: isDone(run, order.to),
  }
}

export const startChain = (spec: ChainBuilderSpec): ChainState => ({
  order: orderOf(spec, '').id,
  chains: {},
  solved: [],
})

/** Another chain for the job on screen. A job already done stays done. */
const withChain = (
  spec: ChainBuilderSpec,
  state: ChainState,
  chain: readonly string[],
): ChainState => {
  const next = { ...state, chains: { ...state.chains, [state.order]: chain } }
  return readChain(spec, next).isDone && !state.solved.includes(state.order)
    ? { ...next, solved: [...state.solved, state.order] }
    : next
}

const linksOf = ({ chains, order }: ChainState): readonly string[] =>
  chains[order] ?? []

export const addLink = (
  spec: ChainBuilderSpec,
  state: ChainState,
  connector: string,
): ChainState =>
  linksOf(state).length < MAX_LINKS
    ? withChain(spec, state, [...linksOf(state), connector])
    : state

export const removeLink = (
  spec: ChainBuilderSpec,
  state: ChainState,
): ChainState => withChain(spec, state, linksOf(state).slice(0, -1))

export const clearLinks = (
  spec: ChainBuilderSpec,
  state: ChainState,
): ChainState => withChain(spec, state, [])

/** A place given along and across the chain, as the drawing counts it. */
const placeAt = ({ axis }: ChainFrame, along: number, across: number): Point =>
  axis === 'x' ? { x: along, y: across } : { x: across, y: along }

/** The same place, ready for a path. */
const step = (frame: ChainFrame, along: number, across: number): string => {
  const { x, y } = placeAt(frame, along, across)
  return `${round(x)} ${round(y)}`
}

/** The front edge of a form. A block and the piece it takes share it. */
const edgePath = (
  mark: ChainMark,
  frame: ChainFrame,
  along: number,
  across: number,
): string =>
  EDGES[mark]
    .split(', ')
    .map((line) => {
      const shares = line.split(' ').map(Number)
      const places = shares.flatMap((share, index) => {
        const depth = shares[index + 1]
        return index % 2 === 1 || depth === undefined
          ? []
          : [
              step(
                frame,
                along + depth * frame.piece.reach,
                across + share * frame.piece.size,
              ),
            ]
      })
      return `${places.length === 3 ? 'C' : 'L'}${places.join(' ')}`
    })
    .join('')

/** The back of a piece, which is the same in every form. */
const backPath = (frame: ChainFrame): string => {
  const { size, body } = frame.piece
  const r = CORNERS.piece
  return [
    `M${step(frame, body, size)}`,
    `L${step(frame, r, size)}`,
    `Q${step(frame, 0, size)} ${step(frame, 0, size - r)}`,
    `L${step(frame, 0, r)}`,
    `Q${step(frame, 0, 0)} ${step(frame, r, 0)}`,
    `L${step(frame, body, 0)}`,
  ].join('')
}

/**
 * A piece is flat where it comes out of a block and shaped where it goes in.
 * `outline` leaves out the front, which the block that waits for it draws.
 */
export const piecePaths = (
  mark: ChainMark,
  frame: ChainFrame,
): { piece: string; outline: string } => ({
  piece: `${backPath(frame)}${edgePath(mark, frame, frame.piece.body, 0)}Z`,
  outline: backPath(frame),
})

/** Where the mark goes in a piece, whichever way the piece points. */
export const placeMark = (frame: ChainFrame): Point => {
  const { body, size } = frame.piece
  return placeAt(frame, (body - MARK_SIZE) / 2 + 1, (size - MARK_SIZE) / 2)
}

/** A block has the edge of what it takes cut into the side it takes it by. */
const blockPath = (
  mark: ChainMark,
  frame: ChainFrame,
  length: number,
): string => {
  const { piece, block } = frame
  const { size } = block
  const notch = piece.lane - block.lane
  const r = CORNERS.block
  return [
    `M${step(frame, r, 0)}`,
    `Q${step(frame, 0, 0)} ${step(frame, 0, r)}`,
    edgePath(mark, frame, 0, notch),
    `L${step(frame, 0, notch + piece.size)}`,
    `L${step(frame, 0, size - r)}`,
    `Q${step(frame, 0, size)} ${step(frame, r, size)}`,
    `L${step(frame, length - r, size)}`,
    `Q${step(frame, length, size)} ${step(frame, length, size - r)}`,
    `L${step(frame, length, r)}`,
    `Q${step(frame, length, 0)} ${step(frame, length - r, 0)}Z`,
  ].join('')
}

/** A name in parentheses, such as "LLM (text only)", breaks before them. */
const drawName = (
  name: string,
  { block, nameCharacters, fontSize, lineHeight }: ChainFrame,
): ChainText => {
  const lines =
    name.length <= nameCharacters
      ? [name]
      : name
          .split(/ (?=\()/)
          .flatMap((part) => wrapLines(part, nameCharacters, 2))
  const { x, y, anchor } = block.name
  const top = y - ((lines.length - 1) * lineHeight) / 2
  return { x, y: round(top + fontSize * 0.35), anchor, lines }
}

/** The name of a form beside its piece, or under it when the chain is wide. */
const drawLabel = (
  text: string,
  along: number,
  { axis, label }: ChainFrame,
  drop: number,
  anchor: ChainText['anchor'] = 'start',
): ChainText => ({
  ...(axis === 'x'
    ? { x: along + label.x, y: label.y }
    : { x: label.x, y: along + label.y + drop }),
  lines: wrapLines(text, label.maxCharacters, label.maxLines),
  anchor,
})

const drawCaption = (
  text: string,
  along: number,
  { axis, caption }: ChainFrame,
  anchor: ChainText['anchor'] = 'start',
): ChainText => ({
  ...(axis === 'x'
    ? { x: along + caption.x, y: caption.y }
    : { x: caption.x, y: along + caption.y }),
  lines: [text],
  anchor,
})

/** "text", or "text or a photo" when there are several. */
const listMarks = (marks: readonly ChainMark[], locale: Locale): string =>
  [...new Set(marks)]
    .map((mark) => MARK_TEXT[mark][locale])
    .reduce((list, last) =>
      fillText(CHAIN_BUILDER_TEXT.or[locale], { list, last }),
    )

/**
 * Lays a chain out from its first form on, with the wanted form at the far end.
 * The space between them is what is missing. A finished chain has none, so it
 * closes in the middle.
 */
export const drawChain = (
  spec: ChainBuilderSpec,
  state: ChainState,
  frame: ChainFrame,
  locale: Locale,
): ChainDrawing => {
  const { order, chain, run, isDone } = readChain(spec, state)
  const { piece, block, cap, stopGap, waitGap, caption } = frame
  const markOf = (id: string) => formOf(spec, id).mark
  const nameOf = (id: string) => formOf(spec, id).label[locale]
  const last = run.forms.length - 1
  const { stop } = run
  const behindBlock = placeAt(frame, -piece.body - piece.reach, 0)

  const drawPiece = (index: number, along: number): DrawnPiece => {
    const form = run.forms[index] ?? order.from
    const isCurrent = index === last
    return {
      ...placeAt(frame, along, piece.lane),
      mark: markOf(form),
      look: isCurrent ? 'current' : 'passed',
      from: index === 0 ? null : behindBlock,
      attempt:
        isCurrent && stop?.reason === 'refused'
          ? placeAt(frame, stopGap + piece.body, 0)
          : null,
      // A finished chain ends in the wanted form, which has its own name.
      label:
        isDone && isCurrent
          ? null
          : drawLabel(
              nameOf(form),
              along,
              frame,
              index === 0 ? caption.drop : 0,
            ),
    }
  }

  const drawOther = (marks: ChainMark[], along: number): DrawnPiece => ({
    ...placeAt(frame, along, piece.lane),
    mark: marks[0] ?? markOf(order.from),
    look: 'other',
    from: behindBlock,
    attempt: null,
    label: drawLabel(
      upperFirst(listMarks(marks, locale), locale),
      along,
      frame,
      0,
    ),
  })

  let along = frame.start
  const take = (length: number): number => {
    along += length
    return along - length
  }
  const drawCross = (from: number): Point =>
    placeAt(frame, from + stopGap / 2, piece.lane + piece.size / 2)

  const start = drawPiece(0, take(piece.body))
  let cross: Point | null = null
  const links = chain.map((connector, index): DrawnLink => {
    const isStop = index === stop?.at
    const isRefused = isStop && stop.reason === 'refused'
    const isWaiting = stop !== null && index > stop.at
    // Without a piece in it, the block shows the first shape it takes.
    const mark = markOf(
      ((isRefused || isWaiting) && connector.steps[0]?.from) ||
        (run.forms[index] ?? order.from),
    )
    if (isRefused) {
      cross = drawCross(along + piece.reach)
      take(piece.reach + stopGap)
    }
    const isEmpty = isRefused || isWaiting
    if (isEmpty) take(piece.body)
    const at = placeAt(frame, take(block.length), block.lane)
    const other = isStop && stop.reason === 'unhelpful' ? stop.gives : null
    const result = other
      ? drawOther(other, take(piece.body))
      : index < last
        ? drawPiece(index + 1, take(piece.body))
        : null
    if (other) cross = drawCross(take(piece.reach + stopGap) + piece.reach)
    if (isEmpty) take(waitGap)
    return {
      key: `${index}-${connector.id}`,
      block: {
        ...at,
        path: blockPath(mark, frame, block.length),
        name: drawName(connector.name[locale], frame),
        isReached: !isWaiting,
        from: placeAt(frame, ENTRY, 0),
      },
      place: isEmpty
        ? { ...placeAt(frame, -piece.body, piece.lane - block.lane), mark }
        : null,
      result,
    }
  })

  const ending = piece.body + cap.length
  const room = frame.end - frame.start
  const shift = isDone ? (room - (along + cap.length - frame.start)) / 2 : 0
  const goal = isDone ? along - piece.body + shift : frame.end - ending
  const edge = frame.axis === 'x' ? 'end' : 'start'
  const side = frame.axis === 'x' ? ending : 0
  // Beside the piece, the caption would touch the block of a closed chain.
  const hasCaption = frame.axis === 'x' || !isDone
  const middle = piece.lane + piece.size / 2
  return {
    frame,
    path: `M${step(frame, frame.start, middle)}L${step(frame, frame.end, middle)}`,
    start,
    startCaption: drawCaption(
      CHAIN_BUILDER_TEXT.goesIn[locale],
      frame.start,
      frame,
    ),
    links,
    cross,
    wanted: {
      ...placeAt(frame, goal, 0),
      mark: markOf(order.to),
      place: placeAt(frame, 0, piece.lane),
      cap: {
        ...placeAt(frame, piece.body, block.lane),
        path: blockPath(markOf(order.to), frame, cap.length),
      },
      label: drawLabel(
        nameOf(order.to),
        side,
        frame,
        hasCaption ? caption.drop : 0,
        edge,
      ),
      caption: hasCaption
        ? drawCaption(CHAIN_BUILDER_TEXT.wanted[locale], side, frame, edge)
        : null,
    },
    shift: placeAt(frame, round(shift), 0),
    isDone,
  }
}

const listTakes = (
  { steps }: ChainConnector,
  spec: ChainBuilderSpec,
  locale: Locale,
): string =>
  listMarks(
    steps.map(({ from }) => formOf(spec, from).mark),
    locale,
  )

/**
 * A connector at the start of a sentence. A service has a proper name. A kind of
 * model would need an article, which changes with each one, so it has a colon.
 */
const nameAsSubject = (
  { name }: ChainConnector,
  { connectorKind }: ChainBuilderSpec,
  locale: Locale,
): string => (connectorKind === 'service' ? name[locale] : `${name[locale]}:`)

/** What the drawing shows now, for someone who cannot see it. */
export const describeDrawing = (
  spec: ChainBuilderSpec,
  state: ChainState,
  locale: Locale,
): string => {
  const say = CHAIN_BUILDER_TEXT
  const { order, chain, run, isDone } = readChain(spec, state)
  const { forms, stop } = run
  const nameOf = (id: string) => formOf(spec, id).label[locale]
  const steps = chain.map((connector, index) => {
    const gave = forms[index + 1]
    const values = { connector: nameAsSubject(connector, spec, locale) }
    if (gave !== undefined)
      return fillText(say.pictureGave[locale], {
        ...values,
        form: nameOf(gave),
      })
    if (index !== stop?.at) return fillText(say.pictureWaiting[locale], values)
    return stop.reason === 'refused'
      ? fillText(say.pictureRefused[locale], {
          ...values,
          takes: listTakes(connector, spec, locale),
        })
      : fillText(say.pictureUnhelpful[locale], {
          ...values,
          gives: listMarks(stop.gives, locale),
        })
  })
  return [
    fillText(say.picture[locale], {
      from: nameOf(order.from),
      to: nameOf(order.to),
    }),
    ...(chain.length === 0 ? [say.pictureEmpty[locale]] : steps),
    ...(isDone ? [say.pictureDone[locale]] : []),
  ].join(' ')
}

/** What the last connector did to the piece, or why the chain works. */
export const describeChain = (
  spec: ChainBuilderSpec,
  state: ChainState,
  locale: Locale,
): string => {
  const say = CHAIN_BUILDER_TEXT
  const { order, chain, run, isDone } = readChain(spec, state)
  const { forms, stop } = run
  const nameOf = (id: string) => formOf(spec, id).label[locale]
  const to = nameOf(order.to)
  const last = chain.at(-1)
  if (!last)
    return fillText(say.empty[locale], { from: nameOf(order.from), to })
  if (isDone) {
    const [shortest] = findChains(spec.connectors, order.from, order.to)
    const n = shortest?.length ?? chain.length
    const spare = fillText(say[n === 1 ? 'longerThanOne' : 'longer'][locale], {
      n: formatNumber(n, locale),
    })
    return n < chain.length
      ? `${order.why[locale]} ${spare}`
      : order.why[locale]
  }
  if (forms.includes(order.to)) return fillText(say.wentPast[locale], { to })

  const form = lastOf(run)
  const stuck = stop && chain[stop.at]
  if (!stuck) {
    const passed = fillText(say.passed[locale], {
      connector: nameAsSubject(last, spec, locale),
      a: nameOf(forms.at(-2) ?? order.from),
      b: nameOf(form),
      to,
    })
    const full = fillText(say.full[locale], { max: MAX_LINKS })
    return chain.length === MAX_LINKS ? `${passed} ${full}` : passed
  }
  const connector = nameAsSubject(stuck, spec, locale)
  const reason =
    stop.reason === 'refused'
      ? fillText(say.refused[locale], {
          connector,
          form: nameOf(form),
          takes: listTakes(stuck, spec, locale),
        })
      : fillText(say.unhelpful[locale], {
          connector,
          mark: MARK_TEXT[formOf(spec, form).mark][locale],
          gives: listMarks(stop.gives, locale),
          to,
        })
  const advice = stop.at < chain.length - 1 ? say.waiting : say.retry
  return `${reason} ${advice[locale]}`
}

/** How many jobs are left and, once none is, what they showed. */
export const describeGoal = (
  { orders, finding }: ChainBuilderSpec,
  { solved }: ChainState,
  locale: Locale,
): ChainBuilderView['goal'] => {
  const n = formatNumber(orders.length, locale)
  const reached = orders.every(({ id }) => solved.includes(id))
  return {
    reached,
    text: reached
      ? finding[locale]
      : fillText(CHAIN_BUILDER_TEXT.goal[locale], { n }),
    hint: fillText(CHAIN_BUILDER_TEXT.goalHint[locale], {
      done: formatNumber(solved.length, locale),
      n,
    }),
  }
}
