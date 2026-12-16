import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale, Localized } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  CODE_EXPLORER_TEXT,
  COUNTS,
  TOOL_NAMES,
} from '@/lib/labs/code-explorer/constants'
import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'
import type {
  Call,
  Drawing,
  Edit,
  ExplorerState,
  Outcome,
  ResultRow,
  ResultView,
  Step,
  StepOf,
  Tone,
  Verdict,
} from '@/lib/labs/code-explorer/types'
import {
  callersSeen,
  canCopy,
  costOfAll,
  EVERY_FILE,
  findCallers,
  findExporter,
  isFinished,
  namesOf,
  placeOfLine,
  stepAt,
  stepOfKind,
  tokensOf,
} from '@/lib/labs/code-explorer/utils'

/** Without its folder: "cart.ts". */
export const baseName = (path: string): string => path.split('/').at(-1) ?? path

const folderOf = (path: string) => path.slice(0, path.lastIndexOf('/'))

export const countOf = (
  kind: keyof typeof COUNTS,
  n: number,
  locale: Locale,
): string =>
  fillText(pick(COUNTS[kind][n === 1 ? 'one' : 'many'], locale), {
    n: formatNumber(n, locale),
  })

const listFiles = (paths: readonly string[], locale: Locale) =>
  formatList(paths.map(baseName), locale)

type Said = { tone: Tone; text: Localized; values?: Record<string, string> }

const tokensAdded = (call: Call | null) =>
  (call?.found ?? []).reduce((sum, { tokens }) => sum + tokens, 0)

const linesFound = (call: Call | null) =>
  (call?.found ?? [])
    .flatMap(({ lines }) => Object.values(lines))
    .reduce((sum, lines) => sum + lines.length, 0)

const noteOf = (
  { globs, greps }: CodeExplorerSpec,
  call: Call | null,
  locale: Locale,
): string => {
  const queries =
    call?.tool === 'glob' ? globs : call?.tool === 'grep' ? greps : []
  const note = queries.find(({ text }) => text === call?.ask)?.note
  return note ? pick(note, locale) : ''
}

/** The parts of a sentence about the functions that call another. */
const callValues = (
  spec: CodeExplorerSpec,
  step: StepOf<'calls'>,
  locale: Locale,
) => {
  const [name, alias] = step.names
  const callers = findCallers(spec.files, step.names)
  return {
    name,
    alias,
    exporter: baseName(findExporter(spec.files, step) ?? ''),
    byAlias: formatNumber(
      callers.filter((caller) => caller.name === alias).length,
      locale,
    ),
    missed: pick(step.missed, locale),
  }
}

/** Where each kind of step starts, before the reader does anything in it. */
const sayStart = (state: ExplorerState, step: Step): Said => {
  const say = CODE_EXPLORER_TEXT
  if (step.kind === 'line') return { tone: 'part', text: say.startLine }
  if (step.kind === 'names') return { tone: 'part', text: say.startNames }
  if (step.kind === 'edit') {
    const isSeen = step.edits.every((edit) => canCopy(state, step.file, edit))
    return { tone: 'part', text: isSeen ? say.ready : say.startEdit }
  }
  return { tone: 'part', text: say.soFarNone }
}

/** A step that has its answer, by the tool that gave it. */
const saySolved = (
  { tool, files }: Extract<Outcome, { kind: 'solved' }>,
  step: Step,
): Said => {
  const say = CODE_EXPLORER_TEXT
  if (step.kind === 'edit') return { tone: 'right', text: say.edited }
  if (step.kind === 'names')
    return tool === 'glob'
      ? { tone: 'right', text: say.namesByGlob }
      : { tone: 'part', text: say.namesByRead }
  if (files > 1) return { tone: 'part', text: say.lineByAll }
  return {
    tone: 'right',
    text: tool === 'grep' ? say.lineByGrep : say.lineByRead,
  }
}

/** A call that found something, and not what the step asks for. */
const sayElsewhere = (
  { tool }: Extract<Outcome, { kind: 'elsewhere' }>,
  state: ExplorerState,
  step: Step,
): Said => {
  const say = CODE_EXPLORER_TEXT
  if (step.kind === 'edit') {
    const isSeen = step.edits.every((edit) => canCopy(state, step.file, edit))
    return { tone: 'part', text: isSeen ? say.editNext : say.readNext }
  }
  if (tool === 'read') return { tone: 'wrong', text: say.otherRead }
  if (tool === 'glob')
    return {
      tone: 'wrong',
      text: step.kind === 'names' ? say.otherNames : say.otherGlob,
    }
  return {
    tone: 'wrong',
    text: step.kind === 'calls' ? say.otherCalls : say.otherGrep,
  }
}

const sayOutcome = (
  outcome: Outcome,
  state: ExplorerState,
  step: Step,
): Said => {
  const say = CODE_EXPLORER_TEXT
  switch (outcome.kind) {
    case 'solved':
      return saySolved(outcome, step)
    case 'elsewhere':
      return sayElsewhere(outcome, state, step)
    case 'complete':
      return { tone: 'right', text: say.complete }
    case 'missing':
      return {
        tone: 'wrong',
        text: outcome.byAlias ? say.missingAlias : say.missingName,
      }
    case 'known':
      return { tone: 'right', text: say.known }
    case 'so-far':
      return { tone: 'part', text: say.soFar }
    case 'more':
      return { tone: 'right', text: say.more }
    case 'all-read':
      return { tone: 'part', text: say.allRead }
    case 'alias':
      return { tone: 'right', text: say.alias }
    case 'ready':
      return { tone: 'right', text: say.ready }
    case 'early':
      return { tone: 'wrong', text: say.early }
    case 'late':
      return { tone: 'part', text: say.late }
    case 'blind':
      return { tone: 'wrong', text: say.blind }
    case 'repeated':
      return { tone: 'wrong', text: say.repeated }
    case 'spilled':
      return { tone: 'wrong', text: say.spilled }
    case 'nothing':
      return {
        tone: 'wrong',
        text: outcome.tool === 'glob' ? say.nothingGlob : say.nothingGrep,
      }
    case 'extra':
      return { tone: 'part', text: say.extra }
  }
}

/** The files a sentence about a step names. */
const filesToName = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  step: Step,
): readonly string[] => {
  const { outcome } = state
  if (outcome?.kind === 'missing' || outcome?.kind === 'more')
    return outcome.files
  if (step.kind === 'calls') return callersSeen(state, step)
  return step.kind === 'names' ? namesOf(spec.files, step) : [step.file]
}

/** How the last thing the reader did turned out, and why. */
export const describeOutcome = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  locale: Locale,
): Verdict => {
  const step = stepAt(spec, state.step)
  if (!step) return { tone: 'part', text: '' }
  const { outcome, call } = state
  const hasCalls = step.kind !== 'calls' || callersSeen(state, step).length > 0
  const { tone, text } =
    outcome && (outcome.kind !== 'so-far' || hasCalls)
      ? sayOutcome(outcome, state, step)
      : sayStart(state, step)
  const listed = filesToName(spec, state, step)
  const files = call?.found.length ?? 0
  const edit = stepOfKind(spec, 'edit')
  const says = edit?.edits.find(({ id }) => id === call?.ask)?.says
  const opened = new Set(call?.found.flatMap(({ names }) => names)).size
  const n = formatNumber(
    outcome?.kind === 'repeated' || outcome?.kind === 'spilled'
      ? outcome.times
      : listed.length,
    locale,
  )
  const target =
    outcome?.kind === 'elsewhere' && step.kind !== 'edit'
      ? (call?.ask ?? '')
      : step.kind === 'line'
        ? step.file
        : (edit?.file ?? '')
  const filled = fillText(pick(text, locale), {
    ...(step.kind === 'calls' ? callValues(spec, step, locale) : {}),
    n,
    list: listFiles(listed, locale),
    file: baseName(target),
    at:
      step.kind === 'line'
        ? formatNumber(placeOfLine(spec.files, step) + 1, locale)
        : '',
    tokens: formatNumber(tokensAdded(call), locale),
    names: countOf('names', opened, locale),
    lines: countOf('lines', linesFound(call), locale),
    files:
      outcome?.kind === 'more'
        ? countOf('moreFiles', listed.length, locale)
        : outcome?.kind === 'so-far'
          ? countOf('files', listed.length, locale)
          : countOf('files', call?.tool === 'read' ? files : opened, locale),
    folders: countOf('folders', new Set(listed.map(folderOf)).size, locale),
    missing: countOf('missing', listed.length, locale),
    says: says ? pick(says, locale) : '',
    note: noteOf(spec, call, locale),
  })
  return { tone, text: filled.trim() }
}

/** A call the way code writes it: `Grep(pattern: "serviceFee")`. */
export const nameCall = (
  spec: CodeExplorerSpec,
  { tool, ask }: Pick<Call, 'tool' | 'ask'>,
): string => {
  if (ask === EVERY_FILE) return `${TOOL_NAMES.read} × ${spec.files.length}`
  const edit = stepOfKind(spec, 'edit')
  const written = edit?.edits.find(({ id }) => id === ask)
  const inside =
    tool === 'read'
      ? `file_path: "${ask}"`
      : tool === 'edit'
        ? [
            `file_path: "${edit?.file ?? ''}"`,
            ...(written?.all ? ['replace_all: true'] : []),
          ].join(', ')
        : `pattern: "${ask}"`
  return `${TOOL_NAMES[tool]}(${inside})`
}

/** The text Grep looked for, apart from the rest of its line. */
const splitMatches = (code: string, text: string): ResultRow['pieces'] =>
  (text === '' ? [code] : code.split(text))
    .flatMap((piece, at) =>
      at === 0
        ? [{ text: piece, isMatch: false }]
        : [
            { text, isMatch: true },
            { text: piece, isMatch: false },
          ],
    )
    .filter((piece) => piece.text !== '')
    .map((piece, id) => ({ id, ...piece }))

const editRows = (
  edit: Edit | undefined,
): Pick<ResultRow, 'place' | 'look' | 'pieces'>[] =>
  edit
    ? [
        ...edit.from.map((code) => ({
          place: '- ',
          look: 'out' as const,
          code,
        })),
        ...edit.to.map((code) => ({ place: '+ ', look: 'in' as const, code })),
      ].map(({ code, ...row }) => ({ ...row, pieces: splitMatches(code, '') }))
    : []

/** What the last call returned, row by row. */
export const viewResult = (
  spec: CodeExplorerSpec,
  { call, spent }: Pick<ExplorerState, 'call' | 'spent'>,
  locale: Locale,
): ResultView | null => {
  if (!call) return null
  const say = CODE_EXPLORER_TEXT
  const { tool, ask, found } = call
  const plain = (place: string, code: string, text = '') => ({
    place,
    look: 'plain' as const,
    pieces: splitMatches(code, text),
  })
  const note = (text: string) => ({
    place: '',
    look: 'note' as const,
    pieces: splitMatches(text, ''),
  })
  const rows =
    found.length > 1
      ? found.map(({ names, tokens }) =>
          plain(
            `${names[0] ?? ''}  `,
            fillText(pick(say.opened, locale), {
              tokens: formatNumber(tokens, locale),
            }),
          ),
        )
      : found.flatMap(({ rows }) =>
          rows.map(({ place, code }) =>
            plain(place, code, tool === 'grep' ? ask : ''),
          ),
        )
  const edit = stepOfKind(spec, 'edit')?.edits.find(({ id }) => id === ask)
  const isSent = found.length > 0
  return {
    name: nameCall(spec, call),
    added: isSent
      ? fillText(pick(say.added, locale), {
          tokens: formatNumber(tokensAdded(call), locale),
        })
      : null,
    rows: [
      ...(tool === 'edit' ? editRows(edit) : []),
      ...rows,
      ...(isSent ? [] : [note(pick(say.notSent, locale))]),
    ].map((row, at) => ({
      id: `${at}`,
      isApart: tool === 'grep' && row.place !== '',
      ...row,
    })),
    turn: spent.length,
  }
}

const countSeen = ({ lines }: Pick<ExplorerState, 'lines'>) =>
  Object.values(lines).reduce((sum, seen) => sum + seen.length, 0)

const countAll = ({ files }: CodeExplorerSpec) =>
  files.reduce((sum, { code }) => sum + code.length, 0)

/** "los 12 archivos", inside a sentence. */
const pickEveryFile = ({ files }: CodeExplorerSpec, locale: Locale): string =>
  fillText(pick(CODE_EXPLORER_TEXT.theFiles, locale), { n: files.length })

/** What is in the context now, against opening everything. */
export const describeContext = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  locale: Locale,
): string =>
  fillText(
    pick(
      CODE_EXPLORER_TEXT[state.spent.length === 0 ? 'readingStart' : 'reading'],
      locale,
    ),
    {
      calls: countOf('calls', state.spent.length, locale),
      seen: formatNumber(countSeen(state), locale),
      total: formatNumber(countAll(spec), locale),
      tokens: formatNumber(tokensOf(state), locale),
      files: pickEveryFile(spec, locale),
      all: formatNumber(costOfAll(spec.files), locale),
    },
  )

export const describeGoal = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  locale: Locale,
): { reached: boolean; text: string; hint: string } => {
  const say = CODE_EXPLORER_TEXT
  const tokens = state.metWith ?? tokensOf(state)
  const all = costOfAll(spec.files)
  const isOver = tokens > spec.limit
  const reached = state.metWith !== null
  const isLate = isFinished(spec, state) && isOver
  const fill = (text: Localized) =>
    fillText(pick(text, locale), {
      steps: spec.steps.length,
      limit: formatNumber(spec.limit, locale),
      tokens: formatNumber(tokens, locale),
      files: pickEveryFile(spec, locale),
      all: formatNumber(all, locale),
      times: formatNumber(all / Math.max(tokens, 1), locale, 1),
      finding: pick(spec.finding, locale),
    })
  return {
    reached,
    text: fill(reached ? say.goalMet : isLate ? say.goalOver : say.goal),
    hint: isLate ? '' : fill(isOver ? say.hintOver : say.hint),
  }
}

/** The drawing in words: what is in the context, file by file. */
export const describeDrawing = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  { rows }: Pick<Drawing, 'rows'>,
  locale: Locale,
): string => {
  const say = CODE_EXPLORER_TEXT
  const read = rows.flatMap(({ path }) => {
    const n = state.lines[path]?.length ?? 0
    return n > 0
      ? [
          fillText(pick(say.drawingPart, locale), {
            lines: countOf('lines', n, locale),
            file: baseName(path),
          }),
        ]
      : []
  })
  const named = rows.flatMap(({ path, isKnown }) =>
    isKnown && !state.lines[path] ? [baseName(path)] : [],
  )
  const marked = (mark: 'right' | 'wrong') =>
    rows.flatMap((row) => (row.mark === mark ? [baseName(row.path)] : []))
  const parts: [Localized, string[]][] = [
    [say.drawingLines, read],
    [say.drawingNames, named],
    [say.drawingMarks, marked('right')],
    [say.drawingCrosses, marked('wrong')],
  ]
  const told = parts.flatMap(([text, list]) =>
    list.length > 0
      ? [fillText(pick(text, locale), { list: formatList(list, locale) })]
      : [],
  )
  return [
    fillText(pick(say.drawing, locale), {
      files: countOf('files', spec.files.length, locale),
      total: formatNumber(countAll(spec), locale),
    }),
    ...(told.length > 0 ? told : [pick(say.drawingEmpty, locale)]),
    `${fillText(pick(say.context, locale), {
      tokens: formatNumber(tokensOf(state), locale),
    })}.`,
  ].join(' ')
}
