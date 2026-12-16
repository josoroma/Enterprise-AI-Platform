import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'
import type { ExplorerState } from '@/lib/labs/code-explorer/types'
import {
  answerCallers,
  costOfAll,
  EVERY_FILE,
  findCallers,
  nextStep,
  runEdit,
  runGlob,
  runGrep,
  runTool,
  startExplorer,
  stepOfKind,
  tokensOf,
} from '@/lib/labs/code-explorer/utils'
import { unmet } from '@/lib/labs/rules'

/** How many times more everything costs than the job may. */
const TIMES_MORE = 4

/** The job done well: look for each thing, and open only what will change. */
export const bestRun = (spec: CodeExplorerSpec): ExplorerState =>
  spec.steps.reduce((state, step, at) => {
    const here = at === 0 ? state : nextStep(spec, state)
    if (step.kind === 'line') {
      const tries = spec.greps
        .map(({ text }) => runTool(spec, here, 'grep', text))
        .filter(({ isSolved }) => isSolved)
        .sort((a, b) => tokensOf(a) - tokensOf(b))
      return tries[0] ?? here
    }
    if (step.kind === 'names')
      return here.isSolved ? here : runTool(spec, here, 'glob', step.pattern)
    if (step.kind === 'edit')
      return runTool(
        spec,
        runTool(spec, here, 'read', step.file),
        'edit',
        step.right,
      )
    return answerCallers(
      spec,
      step.names.reduce((now, name) => {
        const isUsed = now.call?.tool === 'grep' && now.call.ask === name
        return isUsed ? now : runTool(spec, now, 'grep', name)
      }, here),
    )
  }, startExplorer(spec))

/** Opening everything first, and then the same answers. */
export const worstRun = (spec: CodeExplorerSpec): ExplorerState =>
  spec.steps.reduce(
    (state, step, at) => {
      const here = at === 0 ? state : nextStep(spec, state)
      if (step.kind === 'edit') return runTool(spec, here, 'edit', step.right)
      return step.kind === 'calls' ? answerCallers(spec, here) : here
    },
    runTool(spec, startExplorer(spec), 'read', EVERY_FILE),
  )

export const codeExplorerIssues = (spec: CodeExplorerSpec): string[] => {
  const { files, globs, greps, limit } = spec
  const line = stepOfKind(spec, 'line')
  const calls = stepOfKind(spec, 'calls')
  const edit = stepOfKind(spec, 'edit')
  const names = stepOfKind(spec, 'names')
  const code = files.find(({ path }) => path === line?.file)?.code ?? []
  const callers = findCallers(files, calls?.names ?? [])
  const [, alias = ''] = calls?.names ?? []
  const edits = (edit?.edits ?? []).map((item) => ({
    ...item,
    ...runEdit(files, edit?.file ?? '', item),
  }))
  const worst = worstRun(spec)
  return unmet([
    [startExplorer(spec).metWith === null, 'The lab opens with work to do'],
    [bestRun(spec).metWith !== null, 'Searching first does the job in time'],
    [
      worst.isSolved && worst.step === spec.steps.length - 1,
      'Opening every file also does the job',
    ],
    [
      costOfAll(files) >= limit * TIMES_MORE,
      `Opening every file costs at least ${TIMES_MORE} times the limit`,
    ],
    [
      !line || code.filter((item) => item.includes(line.text)).length === 1,
      'The line to find is in its file once',
    ],
    [
      globs.some(({ text }) => runGlob(files, text).names.length === 0),
      'Glob finds nothing with some pattern',
    ],
    [
      greps.some(({ text }) => runGrep(files, text).names.length === 0),
      'Grep finds nothing with some text',
    ],
    [
      !calls ||
        (callers.some(({ name }) => name !== alias) &&
          callers.some(({ name }) => name === alias)),
      'Some files call the function by each of its names',
    ],
    [
      !calls ||
        files.some(({ code }) =>
          code.some((item) => item.includes(calls.names.join(' as '))),
        ),
      'A file exports the function again with its other name',
    ],
    [
      !edit || edits.some(({ id, times }) => id === edit.right && times === 1),
      'The text of the right edit is there once',
    ],
    [
      !edit || edits.some(({ times, isDone }) => times > 1 && !isDone),
      'The text of some edit is there more than once, so it fails',
    ],
    [
      !names ||
        greps.every(
          ({ text }) =>
            !runGlob(files, names.pattern).names.every((path) =>
              runGrep(files, text).names.includes(path),
            ),
        ),
      'No text Grep looks for finds every file of the last step',
    ],
  ])
}
