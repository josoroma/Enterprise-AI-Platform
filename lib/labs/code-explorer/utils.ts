import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'
import type {
  Call,
  Edit,
  ExplorerState,
  Found,
  Lines,
  Outcome,
  OutputRow,
  SourceFile,
  Step,
  StepOf,
  Tool,
} from '@/lib/labs/code-explorer/types'

/** What Read gets when the reader opens everything. */
export const EVERY_FILE = '*'

const CHARACTERS_PER_TOKEN = 4

export const countTokens = (text: string): number =>
  Math.ceil(text.length / CHARACTERS_PER_TOKEN)

const escape = (text: string) => text.replace(/[\\^$.*+?()[\]{}|]/g, '\\$&')

const GLOB_PIECES: Record<string, string> = {
  '**/': '(?:[^/]+/)*',
  '**': '.*',
  '*': '[^/]*',
}

/** `*` stays inside a folder. `**` goes through any number of them. */
export const matchesGlob = (pattern: string, path: string): boolean => {
  const source = pattern
    .split(/(\*\*\/|\*\*|\*)/)
    .map((piece) => GLOB_PIECES[piece] ?? escape(piece))
    .join('')
  return new RegExp(`^${source}$`).test(path)
}

/** Where a tool says the line is: from 1, as editors count. */
const giveBack = (
  rows: readonly OutputRow[],
  known: Partial<Pick<Found, 'names' | 'lines'>> = {},
): Found => ({
  rows,
  names: [],
  lines: {},
  ...known,
  tokens: countTokens(
    rows.map(({ place, code }) => `${place}${code}`).join('\n'),
  ),
})

export const runGlob = (
  files: readonly SourceFile[],
  pattern: string,
): Found => {
  const names = files
    .map(({ path }) => path)
    .filter((path) => matchesGlob(pattern, path))
  return names.length === 0
    ? giveBack([{ place: '', code: 'No files found' }])
    : giveBack(
        names.map((place) => ({ place, code: '' })),
        { names },
      )
}

/** Finds the text as it is written. The real tool takes regular expressions. */
export const runGrep = (files: readonly SourceFile[], text: string): Found => {
  const hits = files.flatMap(({ path, code }) =>
    code.flatMap((line, at) =>
      line.includes(text) ? [{ path, at, line }] : [],
    ),
  )
  if (hits.length === 0)
    return giveBack([{ place: '', code: 'No matches found' }])
  const names = [...new Set(hits.map(({ path }) => path))]
  return giveBack(
    hits.map(({ path, at, line }) => ({
      place: `${path}:${at + 1}:`,
      code: line,
    })),
    {
      names,
      lines: Object.fromEntries(
        names.map((name) => [
          name,
          hits.filter(({ path }) => path === name).map(({ at }) => at),
        ]),
      ),
    },
  )
}

export const runRead = ({ path, code }: SourceFile): Found =>
  giveBack(
    code.map((line, at) => ({
      place: `${String(at + 1).padStart(2)}  `,
      code: line,
    })),
    { names: [path], lines: { [path]: code.map((_, at) => at) } },
  )

/** The first line of every place where a text is, however many lines it has. */
export const findText = (
  code: readonly string[],
  text: readonly string[],
): number[] => {
  const pieces = code.join('\n').split(text.join('\n'))
  return pieces.slice(1).map(
    (_, at) =>
      pieces
        .slice(0, at + 1)
        .join(text.join('\n'))
        .split('\n').length - 1,
  )
}

/** The lines an edit would change: those that are not the same afterwards. */
const linesOf = (edit: Edit, starts: readonly number[]): number[] =>
  starts.flatMap((start) =>
    edit.from.flatMap((line, at) => (line === edit.to[at] ? [] : [start + at])),
  )

type EditResult = {
  found: Found
  files: readonly SourceFile[]
  /** The lines the text was on, changed or not. */
  lines: Lines
  times: number
  isDone: boolean
}

export const runEdit = (
  files: readonly SourceFile[],
  path: string,
  edit: Edit,
): EditResult => {
  const code = files.find((file) => file.path === path)?.code ?? []
  const starts = findText(code, edit.from)
  const times = starts.length
  const isDone = times === 1 || (times > 1 && edit.all === true)
  const message = isDone
    ? `The file ${path} has been updated.`
    : times === 0
      ? 'String to replace not found in file.'
      : `Found ${times} matches of the string to replace, but replace_all is false.`
  return {
    found: giveBack([{ place: '', code: message }]),
    files: isDone
      ? files.map((file) =>
          file.path === path
            ? {
                path,
                code: code
                  .join('\n')
                  .replaceAll(edit.from.join('\n'), () => edit.to.join('\n'))
                  .split('\n'),
              }
            : file,
        )
      : files,
    lines: { [path]: linesOf(edit, starts) },
    times,
    isDone,
  }
}

/** What opening every file puts in the context. */
export const costOfAll = (files: readonly SourceFile[]): number =>
  files.reduce((sum, file) => sum + runRead(file).tokens, 0)

/** The lines that call a function by a name, without the one that defines it. */
const callsTo = (code: readonly string[], name: string): number[] =>
  code.flatMap((line, at) =>
    line.includes(`${name}(`) && !line.includes(`function ${name}(`)
      ? [at]
      : [],
  )

/** Every file that calls the function, with the lines and the name it uses. */
export const findCallers = (
  files: readonly SourceFile[],
  names: readonly string[],
): { path: string; name: string; lines: number[] }[] =>
  files.flatMap(({ path, code }) =>
    names.flatMap((name) => {
      const lines = callsTo(code, name)
      return lines.length > 0 ? [{ path, name, lines }] : []
    }),
  )

const hasSeen = (lines: Lines, path: string, wanted: readonly number[]) =>
  wanted.some((at) => lines[path]?.includes(at))

/** The files whose call is in the context. */
export const callersSeen = (
  state: Pick<ExplorerState, 'files' | 'lines'>,
  step: StepOf<'calls'>,
): string[] => [
  ...new Set(
    findCallers(state.files, step.names)
      .filter(({ path, lines }) => hasSeen(state.lines, path, lines))
      .map(({ path }) => path),
  ),
]

/** The file that exports the function again, with its other name. */
export const findExporter = (
  files: readonly SourceFile[],
  { names }: Pick<StepOf<'calls'>, 'names'>,
): string | undefined =>
  files.find(({ code }) =>
    code.some((line) => line.includes(names.join(' as '))),
  )?.path

/** Where the line of a step is, from 0. */
export const placeOfLine = (
  files: readonly SourceFile[],
  { file, text }: Pick<StepOf<'line'>, 'file' | 'text'>,
): number =>
  files
    .find(({ path }) => path === file)
    ?.code.findIndex((line) => line.includes(text)) ?? -1

export const namesOf = (
  files: readonly SourceFile[],
  { pattern }: Pick<StepOf<'names'>, 'pattern'>,
): string[] =>
  files.map(({ path }) => path).filter((path) => matchesGlob(pattern, path))

/** Whether what is in the context answers a step by itself. */
const isKnown = (
  { files, lines, names, changed }: ExplorerState,
  step: Step,
): boolean => {
  if (step.kind === 'line')
    return hasSeen(lines, step.file, [placeOfLine(files, step)])
  if (step.kind === 'names')
    return namesOf(files, step).every((path) => names.includes(path))
  return step.kind === 'edit' && Object.keys(changed).length > 0
}

/** Claude copies the text it replaces, so it has to have seen all of it. */
export const canCopy = (
  { files, lines }: Pick<ExplorerState, 'files' | 'lines'>,
  path: string,
  { from }: Pick<Edit, 'from'>,
): boolean => {
  const code = files.find((file) => file.path === path)?.code ?? []
  return findText(code, from).some((start) =>
    from.every((_, at) => lines[path]?.includes(start + at)),
  )
}

export const startExplorer = (spec: CodeExplorerSpec): ExplorerState => ({
  tool: 'glob',
  step: 0,
  isSolved: false,
  files: spec.files,
  found: [],
  names: [],
  lines: {},
  spent: [],
  call: null,
  outcome: null,
  clash: {},
  changed: {},
  metWith: null,
})

const addLines = (known: Lines, more: Lines): Lines => ({
  ...known,
  ...Object.fromEntries(
    Object.entries(more).map(([path, lines]) => [
      path,
      [...new Set([...(known[path] ?? []), ...lines])].sort((a, b) => a - b),
    ]),
  ),
})

const addNames = (known: readonly string[], { found }: Call): string[] => [
  ...new Set([...known, ...found.flatMap(({ names }) => names)]),
]

/** What a call returned goes into the context, and stays there. */
const addCall = (state: ExplorerState, call: Call): ExplorerState => ({
  ...state,
  found:
    call.tool === 'glob' || call.tool === 'grep'
      ? addNames(state.found, call)
      : state.found,
  names: addNames(state.names, call),
  lines: call.found.reduce(
    (lines, found) => addLines(lines, found.lines),
    state.lines,
  ),
  spent: [...state.spent, ...call.found.map(({ tokens }) => tokens)],
  call,
  clash: {},
})

const countLines = (found: readonly Found[]) =>
  found
    .flatMap(({ lines }) => Object.values(lines))
    .reduce((sum, lines) => sum + lines.length, 0)

/** How a search or a read turned out for the step the reader is at. */
const judgeCall = (
  before: ExplorerState,
  after: ExplorerState,
  step: Step,
  { tool, ask, found }: Call,
): Outcome => {
  if (before.isSolved) return { kind: 'extra' }
  const opened = tool === 'read' ? found.length : 0
  if (isKnown(after, step)) return { kind: 'solved', tool, files: opened }
  const names = new Set(found.flatMap((item) => item.names))
  if (names.size === 0) return { kind: 'nothing', tool }
  if (step.kind === 'calls') {
    const known = callersSeen(before, step)
    const files = callersSeen(after, step).filter(
      (path) => !known.includes(path),
    )
    if (ask === EVERY_FILE) return { kind: 'all-read' }
    if (files.length > 0) return { kind: 'more', files }
    if (tool === 'read' && names.has(findExporter(after.files, step) ?? ''))
      return { kind: 'alias' }
  }
  if (
    step.kind === 'edit' &&
    tool === 'read' &&
    step.edits.some((edit) => canCopy(after, step.file, edit)) &&
    names.has(step.file)
  )
    return { kind: 'ready' }
  return {
    kind: 'elsewhere',
    tool,
    count: tool === 'glob' ? names.size : countLines(found),
    files: names.size,
  }
}

const searchFor = (
  files: readonly SourceFile[],
  tool: Exclude<Tool, 'edit'>,
  ask: string,
): Found[] => {
  if (tool === 'glob') return [runGlob(files, ask)]
  if (tool === 'grep') return [runGrep(files, ask)]
  return files
    .filter(({ path }) => ask === EVERY_FILE || path === ask)
    .map(runRead)
}

export const stepAt = (
  { steps }: Pick<CodeExplorerSpec, 'steps'>,
  at: number,
): Step | undefined => steps[at]

export const stepOfKind = <Kind extends Step['kind']>(
  { steps }: Pick<CodeExplorerSpec, 'steps'>,
  kind: Kind,
): StepOf<Kind> | undefined =>
  steps.find((step): step is StepOf<Kind> => step.kind === kind)

const runSearch = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  tool: Exclude<Tool, 'edit'>,
  ask: string,
): ExplorerState => {
  const step = stepAt(spec, state.step)
  const call = { tool, ask, found: searchFor(state.files, tool, ask) }
  const after = addCall(state, call)
  if (!step) return after
  const outcome = judgeCall(state, after, step, call)
  return {
    ...after,
    outcome,
    isSolved: state.isSolved || outcome.kind === 'solved',
  }
}

const tryEdit = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  id: string,
): ExplorerState => {
  const at = spec.steps.findIndex(({ kind }) => kind === 'edit')
  const step = stepOfKind(spec, 'edit')
  const edit = step?.edits.find((item) => item.id === id)
  if (!step || !edit) return state
  const notSent = (kind: 'early' | 'late' | 'blind'): ExplorerState => ({
    ...state,
    call: { tool: 'edit', ask: id, found: [] },
    outcome: { kind },
    clash: {},
  })
  if (state.step < at) return notSent('early')
  if (state.step > at || state.isSolved) return notSent('late')
  if (!canCopy(state, step.file, edit)) return notSent('blind')
  const result = runEdit(state.files, step.file, edit)
  const after = addCall(state, {
    tool: 'edit',
    ask: id,
    found: [result.found],
  })
  if (id === step.right && result.isDone)
    return {
      ...after,
      files: result.files,
      changed: result.lines,
      isSolved: true,
      outcome: { kind: 'solved', tool: 'edit', files: 0 },
    }
  // What a wrong edit changed is put back, so the reader can try again.
  return {
    ...after,
    clash: result.lines,
    outcome: {
      kind: result.isDone ? 'spilled' : 'repeated',
      times: result.times,
    },
  }
}

/** A job done under the limit stays done, whatever the reader tries later. */
const settle = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
): ExplorerState => {
  const tokens = tokensOf(state)
  return state.metWith === null &&
    isFinished(spec, state) &&
    tokens <= spec.limit
    ? { ...state, metWith: tokens }
    : state
}

export const runTool = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  tool: Tool,
  ask: string,
): ExplorerState =>
  settle(
    spec,
    tool === 'edit'
      ? tryEdit(spec, state, ask)
      : runSearch(spec, state, tool, ask),
  )

/** The reader says that the files found so far are all that call it. */
export const answerCallers = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
): ExplorerState => {
  const step = stepAt(spec, state.step)
  if (step?.kind !== 'calls' || state.isSolved) return state
  const seen = callersSeen(state, step)
  const missing = findCallers(state.files, step.names).filter(
    ({ path }) => !seen.includes(path),
  )
  return missing.length === 0
    ? settle(spec, {
        ...state,
        isSolved: true,
        outcome: { kind: 'complete' },
      })
    : {
        ...state,
        outcome: {
          kind: 'missing',
          files: [...new Set(missing.map(({ path }) => path))],
          byAlias: missing.some(({ name }) => name === step.names[1]),
        },
      }
}

/** The next question. What Claude already has may answer it. */
export const nextStep = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
): ExplorerState => {
  const at = state.step + 1
  const step = stepAt(spec, at)
  if (!state.isSolved || !step) return state
  const isSolved = isKnown(state, step)
  return settle(spec, {
    ...state,
    step: at,
    isSolved,
    clash: {},
    outcome: isSolved
      ? { kind: 'known' }
      : step.kind === 'calls'
        ? { kind: 'so-far' }
        : null,
  })
}

export const tokensOf = ({ spent }: Pick<ExplorerState, 'spent'>): number =>
  spent.reduce((sum, tokens) => sum + tokens, 0)

export const isFinished = (
  { steps }: Pick<CodeExplorerSpec, 'steps'>,
  { step, isSolved }: Pick<ExplorerState, 'step' | 'isSolved'>,
): boolean => isSolved && step === steps.length - 1
