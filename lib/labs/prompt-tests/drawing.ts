import { formatNumber } from '@/lib/format/utils'
import { pick, fillText } from '@/lib/i18n/utils'
import type { Locale } from '@/lib/i18n/types'
import { round } from '@/lib/labs/numbers'
import {
  BLOCK_GAP,
  MIN_LEADER,
  PROMPT_TESTS_TEXT,
} from '@/lib/labs/prompt-tests/constants'
import type {
  Band,
  CaseLine,
  Column,
  Frame,
  Mark,
  PlacedColumn,
  Run,
  Sheet,
  Stack,
  TestsState,
  Thread,
  ThreadKind,
} from '@/lib/labs/prompt-tests/types'
import {
  changeOf,
  countPassing,
  isWaiting,
  judge,
  longestPrompt,
  promptSize,
} from '@/lib/labs/prompt-tests/utils'
import type { Choices } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'

const partsOf = (
  { base, changes }: PromptTestsSpec,
  choices: Choices,
): Column['parts'] => [
  { id: 'base', tokens: base.tokens },
  ...changes.flatMap(({ id, options }) => {
    const option = options.find((item) => item.id === choices[id])
    return option ? [{ id, tokens: option.tokens }] : []
  }),
]

const nameRun = (
  { versions }: PromptTestsSpec,
  { id, version }: Run,
  isNow: boolean,
  locale: Locale,
): string => {
  if (!versions) return String(id)
  if (isNow) return pick(PROMPT_TESTS_TEXT.draft, locale)
  return version === null
    ? ''
    : fillText(pick(PROMPT_TESTS_TEXT.version, locale), { n: version })
}

/**
 * Every run, the oldest first, and the draft at the end. The draft is the
 * latest run until it changes or gets published: then that run stays behind
 * and the draft goes on as a copy.
 */
export const listColumns = (
  spec: PromptTestsSpec,
  state: TestsState,
  locale: Locale,
): Column[] => {
  const waiting = isWaiting(state)
  const isCopy = waiting || state.latest.version !== null
  const past = isCopy ? [...state.past, state.latest] : state.past
  const now: Run = {
    id: state.latest.id + (isCopy ? 1 : 0),
    choices: state.draft,
    version: null,
  }
  return [...past, now].map((run) => {
    const isNow = run === now
    const marks = isNow && waiting ? null : judge(spec, run.choices)
    const tokens = promptSize(spec.base.tokens, spec.changes, run.choices)
    return {
      id: run.id,
      label: nameRun(spec, run, isNow, locale),
      isNow,
      isWaiting: marks === null,
      isLive: run.version !== null && run.version === state.live,
      version: run.version,
      marks: marks ?? spec.cases.map((): Mark => 'waiting'),
      passing: countPassing(marks ?? []),
      parts: partsOf(spec, run.choices),
      tokens,
      size: formatNumber(tokens, locale),
    }
  })
}

/**
 * The ones that fit. The draft and the run before it always stay, so the two
 * can be compared. Runs nobody published go first, then versions out of use.
 */
export const pickColumns = (
  columns: readonly Column[],
  slots: number,
): Column[] => {
  if (columns.length <= slots) return [...columns]
  const older = columns.slice(0, -2)
  const gone =
    older.find(({ version }) => version === null) ??
    older.find(({ isLive }) => !isLive)
  return pickColumns(
    columns.filter((column) => column !== gone),
    slots,
  )
}

/** The draft never leaves the right edge, and the earlier runs end there. */
export const placeColumns = (
  columns: readonly Column[],
  { width, slots, slot, now, radius }: Frame,
): PlacedColumn[] => {
  const shown = pickColumns(columns, slots)
  return shown.map((column, index) => {
    const back = shown.length - 1 - index
    return {
      ...column,
      x: round(
        column.isNow ? width - now / 2 : width - now - slot * (back - 0.5),
      ),
      radius: column.isNow ? radius.now : radius.past,
    }
  })
}

const threadKind = (before: Mark, after: Mark): ThreadKind => {
  if (before === 'pass') {
    if (after === 'pass') return 'whole'
    return after === 'waiting' ? 'none' : 'broken'
  }
  return after === 'pass' ? 'fixed' : 'none'
}

/** Every path of a kind has the same commands, so Motion can move it. */
export const threadPath = (
  kind: ThreadKind,
  from: number,
  to: number,
  y: number,
): string => {
  const length = to - from
  if (kind === 'whole') return `M${round(from)} ${y}H${round(to)}`
  if (kind === 'fixed')
    return `M${round(from + length * 0.45)} ${y}H${round(to)}`
  if (kind === 'none') return `M${round(from + 4)} ${y}H${round(to - 4)}`
  // Short threads fray along most of their length, or the strands would clot.
  const strand = Math.min(length * 0.57, 9)
  const cut = round(from + (length - strand) * 0.45)
  const tip = round(cut + strand)
  const strands = [-0.75, 0, 0.75].map(
    (slope) => `M${cut} ${y}L${tip} ${round(y + strand * slope)}`,
  )
  return `M${round(from)} ${y}H${cut}${strands.join('')}`
}

const drawLine = (
  columns: readonly PlacedColumn[],
  index: number,
  { row, radius }: Frame,
): CaseLine => {
  const y = row / 2
  const markIn = (column: PlacedColumn): Mark =>
    column.marks[index] ?? 'waiting'
  const threads = columns.flatMap((column, at): Thread[] => {
    const before = columns[at - 1]
    if (!before) return []
    const kind = threadKind(markIn(before), markIn(column))
    return [
      {
        id: column.id,
        kind,
        path: threadPath(
          kind,
          before.x + before.radius,
          column.x - column.radius,
          y,
        ),
      },
    ]
  })
  const [first] = columns
  const start = round((first?.x ?? 0) - (first?.radius ?? 0) - 4)
  return {
    leader: start < MIN_LEADER ? null : `M2 ${y}H${start}`,
    threads,
    beads: columns.map((column, at) => {
      const before = columns[at - 1]
      return {
        id: column.id,
        x: column.x,
        scale: round(column.radius / radius.now),
        mark: markIn(column),
        change: column.isNow
          ? changeOf(before && markIn(before), markIn(column))
          : null,
      }
    }),
  }
}

const drawStack = (
  { id, x, isNow, parts }: PlacedColumn,
  longest: number,
  { bar, barWidth }: Frame,
): Stack => {
  const scale = bar / longest
  return {
    id,
    x,
    width: isNow ? barWidth.now : barWidth.past,
    blocks: parts.map((part, index) => {
      const below = parts
        .slice(0, index)
        .reduce((sum, { tokens }) => sum + tokens, 0)
      const height = part.tokens * scale
      return {
        id: part.id,
        isBase: index === 0,
        y: round(bar - below * scale - height),
        height: round(Math.max(height - (index === 0 ? 0 : BLOCK_GAP), 1)),
      }
    }),
  }
}

export const drawSheet = (
  spec: PromptTestsSpec,
  all: readonly Column[],
  frame: Frame,
): Sheet => {
  const columns = placeColumns(all, frame)
  const longest = longestPrompt(spec)
  return {
    frame,
    columns,
    lines: spec.cases.map((_, index) => drawLine(columns, index, frame)),
    stacks: columns.map((column) => drawStack(column, longest, frame)),
    liveX: columns.find(({ isLive }) => isLive)?.x ?? null,
  }
}

/** Where the bands behind the rows go, as shares of the width. */
export const placeBands = ({
  frame: { width, now, slot },
  liveX,
}: Pick<Sheet, 'frame' | 'liveX'>): {
  draft: Band
  live: Band | null
} => {
  const band = (left: number, size: number): Band => ({
    left: `${round((left / width) * 100)}%`,
    width: `${round((size / width) * 100)}%`,
  })
  return {
    draft: band(width - now, now),
    live: liveX === null ? null : band(liveX - slot / 2 + 1, slot - 2),
  }
}
