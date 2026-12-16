import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import type {
  End,
  Field,
  ReportCase,
  ReportState,
  Run,
  Sheet,
} from '@/lib/labs/error-report/types'

/** The value of a text field that is in the result. */
export const ON = 'on'

/** What the tool answers today, whatever goes wrong: that it failed. */
export const TODAY: Sheet = { isFlagged: true, values: {}, isTouched: false }

export const startReport = ({ cases }: ErrorReportSpec): ReportState => ({
  caseId: cases[0]?.id ?? '',
  sheets: {},
  solved: [],
})

export const currentCase = (
  { cases }: ErrorReportSpec,
  { caseId }: ReportState,
): ReportCase => {
  const found = cases.find(({ id }) => id === caseId) ?? cases[0]
  if (!found) throw new Error('The lab has no cases')
  return found
}

export const currentSheet = ({ caseId, sheets }: ReportState): Sheet =>
  sheets[caseId] ?? TODAY

/** The roads a field closes with the value it has. */
export const closedBy = (field: Field, value: string | undefined): string[] => {
  if (value === undefined) return []
  if (field.kind === 'text') return field.closes
  return field.options.find(({ id }) => id === value)?.closes ?? []
}

const BLANK: End = { says: { es: '', en: '' }, why: { es: '', en: '' } }

/**
 * What the receiver does with a result. It knows only what the result says: it
 * leaves the roads a field closes, and of those left it takes the one the
 * details name or else the first, which is its habit.
 */
export const readSheet = (
  { flag, fields, detail, moves }: ErrorReportSpec,
  { right, truth, ends, vague }: ReportCase,
  { isFlagged, values }: Sheet,
): Run => {
  const isFlagWrong = isFlagged === (right === flag.move)
  const closed: Record<string, string> = {}
  if (isFlagged) {
    closed[flag.move] = flag.name
    for (const field of fields)
      for (const id of closedBy(field, values[field.id]))
        closed[id] ??= field.name
  } else
    for (const { id } of moves) if (id !== flag.move) closed[id] = flag.name

  const open = moves.flatMap(({ id }) => (id in closed ? [] : [id]))
  const hasDetail = isFlagged && values[detail] !== undefined
  const isTold = hasDetail && open.includes(right)
  const move = (isTold ? right : open[0]) ?? flag.move
  const lies =
    isFlagged && !isFlagWrong
      ? fields.flatMap(({ id, kind }) =>
          kind === 'choice' &&
          values[id] !== undefined &&
          values[id] !== truth[id]
            ? [id]
            : [],
        )
      : []
  const missing = isFlagged
    ? fields.flatMap(({ id }) => (values[id] === undefined ? [id] : []))
    : []
  const isRight = move === right
  const isSure = open.length === 1 && missing.length === 0 && lies.length === 0
  return {
    closed,
    open,
    move,
    way: !isFlagged
      ? 'unmarked'
      : open.length === 1
        ? 'only'
        : isTold
          ? 'told'
          : 'habit',
    isFlagWrong,
    lies,
    blocker: closed[right] ?? null,
    missing,
    hasDetail,
    tone: !isRight ? 'bad' : isSure ? 'good' : 'half',
    end:
      (isRight && isFlagged && !hasDetail ? vague : undefined) ??
      ends[move] ??
      BLANK,
  }
}

export const currentRun = (spec: ErrorReportSpec, state: ReportState): Run =>
  readSheet(spec, currentCase(spec, state), currentSheet(state))

/** Changes the result of the case on screen, and notes it if that solves it. */
const write = (
  spec: ErrorReportSpec,
  state: ReportState,
  change: Partial<Sheet>,
): ReportState => {
  const next = {
    ...state,
    sheets: {
      ...state.sheets,
      [state.caseId]: { ...currentSheet(state), ...change, isTouched: true },
    },
  }
  const isSolved = currentRun(spec, next).tone === 'good'
  return isSolved && !state.solved.includes(state.caseId)
    ? { ...next, solved: [...state.solved, state.caseId] }
    : next
}

export const setFlag = (
  spec: ErrorReportSpec,
  state: ReportState,
  isFlagged: boolean,
): ReportState => write(spec, state, { isFlagged })

/** Gives a field a value, or leaves it out of the result with `null`. */
export const setField = (
  spec: ErrorReportSpec,
  state: ReportState,
  id: string,
  value: string | null,
): ReportState => {
  const rest = Object.entries(currentSheet(state).values).filter(
    ([field]) => field !== id,
  )
  return write(spec, state, {
    values: Object.fromEntries(value === null ? rest : [...rest, [id, value]]),
  })
}

export const openCase = (state: ReportState, caseId: string): ReportState => ({
  ...state,
  caseId,
})

export const isFinished = (
  { cases }: ErrorReportSpec,
  { solved }: ReportState,
): boolean => cases.every(({ id }) => solved.includes(id))
