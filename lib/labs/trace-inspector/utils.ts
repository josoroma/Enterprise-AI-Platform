import { formatMoney, formatNumber, formatPercent } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { nextLeft } from '@/lib/labs/cases'
import {
  CELLS,
  FILL_SECONDS,
  PARTS_SEED,
  RUN_SECONDS,
  TILT_SECONDS,
  TRACE_INSPECTOR_TEXT as TEXT,
  TRACK,
} from '@/lib/labs/trace-inspector/constants'
import type {
  Act,
  AnswersView,
  Cell,
  Conversation,
  MonthView,
  Progress,
  Spec,
  Spot,
  StepView,
  TextPiece,
  Timing,
  TraceState,
  TrackView,
  Verdict,
} from '@/lib/labs/trace-inspector/types'
import { seededShuffle } from '@/lib/random/utils'

/** Conversations that finish, counting those whose part is repaired. */
export const countFinished = (
  conversations: readonly Conversation[],
  repaired: readonly string[],
): number =>
  conversations
    .filter(({ broken }) => !broken || repaired.includes(broken.part))
    .reduce((sum, { count }) => sum + count, 0)

export const countAll = (conversations: readonly Conversation[]): number =>
  conversations.reduce((sum, { count }) => sum + count, 0)

export const startTrace = ({ conversations }: Spec): TraceState => ({
  current: conversations[0]?.id ?? '',
  acts: [],
  openedAt: 0,
})

export const openConversation = (
  state: TraceState,
  id: string,
): TraceState => ({ ...state, current: id, openedAt: state.acts.length })

const conversationOf = ({ conversations }: Spec, id: string): Conversation => {
  const found = conversations.find((item) => item.id === id)
  if (!found) throw new Error(`No conversation "${id}"`)
  return found
}

/** A conversation asks for its first failed step, then for what repairs it. */
export const followProgress = (
  { id, broken }: Conversation,
  acts: readonly Act[],
): Progress => {
  const own = acts.filter(({ on }) => on === id)
  const steps = own.flatMap((act) => ('step' in act ? [act.step] : []))
  const parts = own.flatMap((act) => ('part' in act ? [act.part] : []))
  if (!broken)
    return { stage: steps.includes(null) ? 'solved' : 'step', steps, parts }
  if (!steps.includes(broken.step)) return { stage: 'step', steps, parts }
  return {
    stage: parts.includes(broken.part) ? 'solved' : 'part',
    steps,
    parts,
  }
}

/** Adds what the reader did. Nothing can be said twice, or out of its turn. */
const act = (spec: Spec, state: TraceState, next: Act): TraceState => {
  const { stage, steps, parts } = followProgress(
    conversationOf(spec, state.current),
    state.acts,
  )
  const counts =
    'step' in next
      ? stage === 'step' && !steps.includes(next.step)
      : stage === 'part' && !parts.includes(next.part)
  return counts ? { ...state, acts: [...state.acts, next] } : state
}

/** Marks the first step that failed, or `null` when none did. */
export const markStep = (
  spec: Spec,
  state: TraceState,
  step: number | null,
): TraceState => act(spec, state, { on: state.current, step })

export const repairPart = (
  spec: Spec,
  state: TraceState,
  part: string,
): TraceState => act(spec, state, { on: state.current, part })

export const isSolved = (
  conversation: Conversation,
  acts: readonly Act[],
): boolean => followProgress(conversation, acts).stage === 'solved'

/** The parts repaired, in the order the reader repaired them. */
export const repairedParts = (
  { conversations }: Spec,
  acts: readonly Act[],
): string[] =>
  acts.flatMap((item) =>
    'part' in item &&
    conversations.some(
      ({ id, broken }) => id === item.on && broken?.part === item.part,
    )
      ? [item.part]
      : [],
  )

/** The next conversation to solve, going around from the one on screen. */
export const nextUnsolved = (
  { conversations }: Spec,
  { current, acts }: TraceState,
): string | null =>
  nextLeft(conversations, current, (item) => isSolved(item, acts))

/** Names such as `book_appointment` are code, the same in both editions. */
export const splitCode = (text: string): TextPiece[] =>
  text
    .split(/([a-z]+(?:_[a-z]+)+)/)
    .map((piece, index) => ({ text: piece, isCode: index % 2 === 1 }))
    .filter((piece) => piece.text !== '')

const judgeStep = (
  { broken }: Conversation,
  { stage, steps }: Progress,
  index: number,
): Verdict | null => {
  const isKnown = stage !== 'step' || steps.includes(index)
  if (!isKnown) return null
  if (!broken || index < broken.step) return 'well'
  if (stage === 'solved') return index === broken.step ? 'repaired' : 'gone'
  return index === broken.step ? 'failed' : 'after'
}

export const viewSteps = (
  spec: Spec,
  state: TraceState,
  locale: Locale,
): StepView[] => {
  const conversation = conversationOf(spec, state.current)
  const progress = followProgress(conversation, state.acts)
  return conversation.steps.map(({ name, shows }, index) => ({
    index,
    name: name[locale],
    shows: splitCode(shows[locale]),
    verdict: judgeStep(conversation, progress, index),
    canMark: progress.stage === 'step' && !progress.steps.includes(index),
    isMarked: progress.steps.includes(index),
  }))
}

/** Where the track passes by a step. */
export const placeStop = (index: number, count: number): Spot => ({
  at: (100 * index) / count,
  off: TRACK.stop,
})

/** Where a train stops at the end of the track. */
export const TRACK_END: Spot = { at: 100, off: -(TRACK.gap + TRACK.arrived) }

/** A place as the two CSS variables that position a piece of the drawing. */
export const setSpot = ({ at, off }: Spot): Record<string, number> => ({
  '--at': at,
  '--off': off,
})

export const viewTrack = (
  spec: Spec,
  { current, acts, openedAt }: TraceState,
  locale: Locale,
): TrackView => {
  const conversation = conversationOf(spec, current)
  const { broken, steps } = conversation
  const progress = followProgress(conversation, acts)
  const { stage } = progress
  const count = steps.length
  const hasArrived = stage === 'solved'
  const isOff = stage === 'part'
  // A step that went well is as far as the train is known to have arrived.
  const reached =
    isOff && broken
      ? broken.step
      : Math.max(
          0,
          ...progress.steps
            .filter((step) => step !== null && (!broken || step < broken.step))
            .map(Number),
        )
  const stops = viewSteps(spec, { current, acts, openedAt }, locale).map(
    ({ index, verdict }) => ({
      spot: placeStop(index, count),
      look:
        verdict === 'failed'
          ? ('failed' as const)
          : verdict === 'repaired'
            ? ('mended' as const)
            : hasArrived || index <= reached
              ? ('passed' as const)
              : ('ahead' as const),
      pointsBack: verdict === 'after',
    }),
  )
  // A wrong repair sends the train again, and it fails in the same place.
  const again = acts
    .slice(openedAt)
    .filter((item) => 'part' in item && item.part !== broken?.part).length
  const at = (broken?.step ?? 0) + 1
  return {
    run: `${current}-${again}`,
    from: again > 0 ? placeStop(0, count) : null,
    train: hasArrived ? TRACK_END : placeStop(reached, count),
    isOff,
    hasArrived,
    stops,
    break: broken
      ? {
          spot: placeStop(broken.step, count),
          state: isOff ? 'broken' : hasArrived ? 'mended' : 'hidden',
        }
      : null,
    picture: hasArrived
      ? broken
        ? fillText(TEXT.trainMended[locale], { at })
        : TEXT.trainArrived[locale]
      : isOff
        ? fillText(TEXT.trainOff[locale], { at })
        : fillText(TEXT.trainAt[locale], { count, at: reached + 1 }),
  }
}

/** When each thing moves. Nothing waits for a reader who wants less motion. */
export const timeMoves = (
  { acts, openedAt }: TraceState,
  { isOff, hasArrived, break: piece }: TrackView,
  still: boolean,
): Timing => {
  if (still)
    return {
      run: { duration: 0 },
      tilt: { duration: 0 },
      fill: { delay: 0, duration: 0 },
    }
  // The train leaves the track where it is broken, and has to be back on it
  // before it goes on.
  const waits = hasArrived && piece ? TILT_SECONDS : 0
  const isNew = acts.length > openedAt
  return {
    run: {
      delay: waits,
      duration: RUN_SECONDS,
      ease: isOff ? 'easeIn' : 'easeInOut',
    },
    tilt: {
      delay: isOff ? RUN_SECONDS * 0.9 : 0,
      duration: TILT_SECONDS,
      ease: 'easeOut',
    },
    fill:
      hasArrived && isNew
        ? { delay: waits + RUN_SECONDS, duration: FILL_SECONDS }
        : { delay: 0, duration: 0 },
  }
}

export const viewAnswers = (
  spec: Spec,
  { current, acts }: TraceState,
  locale: Locale,
): AnswersView => {
  const conversation = conversationOf(spec, current)
  const { stage, steps, parts } = followProgress(conversation, acts)
  const { broken } = conversation
  if (!broken || stage === 'step')
    return {
      allWell: {
        isRight: stage === 'solved',
        isWrong: stage === 'step' && steps.includes(null),
      },
      parts: null,
    }
  return {
    allWell: null,
    parts: seededShuffle(spec.parts, PARTS_SEED).map(({ id, label }) => {
      const isChosen = parts.includes(id)
      return {
        id,
        label: label[locale],
        isRight: isChosen && id === broken.part,
        isWrong: isChosen && id !== broken.part,
        canChoose: stage === 'part' && !isChosen,
      }
    }),
  }
}

/** Which marks of the month belong to each conversation that finishes. */
export const shareMonth = (
  spec: Spec,
  acts: readonly Act[],
): { id: string; from: number; to: number }[] => {
  const { conversations } = spec
  const all = countAll(conversations)
  const finished = [
    ...conversations.filter(({ broken }) => !broken),
    ...repairedParts(spec, acts).flatMap((part) =>
      conversations.filter(({ broken }) => broken?.part === part),
    ),
  ]
  const marks = CELLS.columns * CELLS.rows
  // Rounding the running total keeps the marks next to each other, and fills
  // them all when every conversation finishes.
  const upTo = (length: number) =>
    Math.round((marks * countAll(finished.slice(0, length))) / all)
  return finished.map(({ id }, index) => ({
    id,
    from: upTo(index),
    to: upTo(index + 1),
  }))
}

/** Where a column starts. The last one ends where the drawing does. */
const placeColumn = (column: number): number =>
  (column * (100 - CELLS.width)) / (CELLS.columns - 1)

/** The marks in columns, with those of the conversation on screen apart. */
export const drawCells = (
  filled: number,
  own: { from: number; to: number } | undefined,
): Cell[] => {
  const { columns, rows, height, gap } = CELLS
  return Array.from({ length: columns * rows }, (_, index) => {
    const isOwn = own !== undefined && index >= own.from && index < own.to
    return {
      x: placeColumn(Math.floor(index / rows)),
      y: (index % rows) * (height + gap),
      isFilled: index < filled,
      isOwn,
      turn: isOwn ? (index - own.from) / (own.to - own.from) : 0,
    }
  })
}

/** Under the columns that hold marks `from` to `to`, the last one left out. */
export const placeBracket = ({
  from,
  to,
}: {
  from: number
  to: number
}): { before: number; after: number } => ({
  before: placeColumn(Math.floor(from / CELLS.rows)),
  after: 100 - CELLS.width - placeColumn(Math.floor((to - 1) / CELLS.rows)),
})

const monthNumbers = (
  { conversations, personCost }: Spec,
  finished: number,
  locale: Locale,
) => {
  const all = countAll(conversations)
  return {
    n: formatNumber(finished, locale),
    all: formatNumber(all, locale),
    left: formatNumber(all - finished, locale),
    share: formatPercent(finished / all),
    cost: formatMoney((all - finished) * personCost, locale),
  }
}

export const viewMonth = (
  spec: Spec,
  { current, acts }: TraceState,
  locale: Locale,
): MonthView => {
  const { conversations } = spec
  const finished = countFinished(conversations, repairedParts(spec, acts))
  const numbers = monthNumbers(spec, finished, locale)
  const pieces = shareMonth(spec, acts)
  const filled = pieces.at(-1)?.to ?? 0
  const conversation = conversationOf(spec, current)
  // How many go like this one is said once it is solved: before that, the
  // number would say where to look.
  const isOpen = !isSolved(conversation, acts)
  const own = isOpen ? undefined : pieces.find(({ id }) => id === current)
  const label = fillText(TEXT.likeThis[locale], {
    count: formatNumber(conversation.count, locale),
  })
  const picture = fillText(TEXT.cells[locale], { filled })
  return {
    finish: fillText(TEXT.finishValue[locale], numbers),
    rest: fillText(TEXT.restValue[locale], numbers),
    cells: drawCells(filled, own),
    // A kind of conversation too rare for a mark of its own has no bracket.
    bracket: own && own.to > own.from ? { ...placeBracket(own), label } : null,
    picture: own ? `${picture} ${label}.` : picture,
  }
}

/** What the last act on the conversation showed, or where the month is. */
export const describeReading = (
  spec: Spec,
  { current, acts }: TraceState,
  locale: Locale,
): string => {
  const conversation = conversationOf(spec, current)
  const { stage, steps, parts } = followProgress(conversation, acts)
  const { broken, count } = conversation
  const finished = countFinished(spec.conversations, repairedParts(spec, acts))
  const numbers = monthNumbers(spec, finished, locale)
  const isFull = finished === countAll(spec.conversations)
  const why = conversation.why[locale]
  if (stage === 'solved') {
    if (!broken)
      return fillText(TEXT.wasWell[locale], {
        why,
        all: numbers.all,
        count: formatNumber(count, locale),
      })
    const part = spec.parts.find(({ id }) => id === broken.part)
    return fillText(TEXT[isFull ? 'repairedAll' : 'repaired'][locale], {
      ...numbers,
      repair: part?.repair[locale] ?? '',
    })
  }
  if (stage === 'part')
    return fillText(TEXT[parts.length > 0 ? 'wrongPart' : 'found'][locale], {
      why,
    })
  const last = steps.at(-1)
  if (last === undefined)
    return fillText(TEXT[isFull ? 'allFinish' : 'start'][locale], numbers)
  if (last === null) return TEXT.notAllWell[locale]
  return TEXT[broken && last > broken.step ? 'cameLater' : 'wentWell'][locale]
}
