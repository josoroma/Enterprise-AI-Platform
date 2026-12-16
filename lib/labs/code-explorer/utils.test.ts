import { describe, expect, it } from 'vitest'

import type { Tool } from '@/lib/labs/code-explorer/types'
import {
  answerCallers,
  callersSeen,
  costOfAll,
  countTokens,
  EVERY_FILE,
  findCallers,
  findExporter,
  findText,
  matchesGlob,
  nextStep,
  runEdit,
  runGlob,
  runGrep,
  runRead,
  runTool,
  startExplorer,
  stepOfKind,
  tokensOf,
} from '@/lib/labs/code-explorer/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('code-explorer', 'built-in-tools')
const AMOUNTS = 'src/pricing/amounts.ts'

type Move = readonly [Tool, string] | 'answer' | 'next'

const play = (...moves: Move[]) =>
  moves.reduce(
    (state, move) =>
      move === 'answer'
        ? answerCallers(spec, state)
        : move === 'next'
          ? nextStep(spec, state)
          : runTool(spec, state, ...move),
    startExplorer(spec),
  )

const FOUND = ['grep', 'serviceFee'] as const
const TRACED = [
  FOUND,
  'next',
  ['grep', 'bookingFee'],
  'answer',
  'next',
] as const
const READ = [...TRACED, ['read', AMOUNTS]] as const
const CHANGED = [...READ, ['edit', 'function'], 'next'] as const

const required = <Value>(value: Value | undefined): Value => {
  if (value === undefined) throw new Error('The sample has no such thing')
  return value
}
const edits = required(stepOfKind(spec, 'edit')).edits
const editOf = (id: string) => required(edits.find((edit) => edit.id === id))

describe('matchesGlob', () => {
  it.each([
    ['**/*.test.ts', 'src/sales/cart.test.ts', true],
    ['**/*.test.ts', 'cart.test.ts', true],
    ['**/*.test.ts', 'src/sales/cart.ts', false],
    ['src/pricing/*', 'src/pricing/index.ts', true],
    ['src/pricing/*', 'src/pricing/old/index.ts', false],
    ['src/**', 'src/pricing/old/index.ts', true],
    ['*.ts', 'src/cart.ts', false],
    ['tests/**', 'src/sales/cart.test.ts', false],
    // A point is a point, and a bracket is a bracket.
    ['a.ts', 'abts', false],
    ['a(b).ts', 'a(b).ts', true],
  ])('%s on %s: %s', (pattern, path, matches) => {
    expect(matchesGlob(pattern, path)).toBe(matches)
  })
})

describe('the tools', () => {
  it('Glob gives names and no lines', () => {
    const { names, lines, rows } = runGlob(spec.files, 'src/pricing/*')
    expect(names).toHaveLength(3)
    expect(lines).toEqual({})
    expect(rows.map(({ place }) => place)).toEqual(names)
  })

  it('Grep gives each line with its place, from 1', () => {
    const { rows, lines } = runGrep(spec.files, 'function serviceFee(')
    expect(rows).toEqual([
      {
        place: `${AMOUNTS}:6:`,
        code: 'export function serviceFee(price: number, seats: number) {',
      },
    ])
    expect(lines).toEqual({ [AMOUNTS]: [5] })
  })

  it('take the text as it is written', () => {
    expect(runGrep(spec.files, '.test.ts').names).toEqual([])
    expect(runGrep(spec.files, '(').names.length).toBeGreaterThan(0)
  })

  it('say when they find nothing, and that takes tokens too', () => {
    for (const found of [
      runGlob(spec.files, 'tests/**'),
      runGrep(spec.files, '.test.ts'),
    ]) {
      expect(found.names).toEqual([])
      expect(found.rows).toHaveLength(1)
      expect(found.tokens).toBeGreaterThan(0)
    }
  })

  it('Read gives the whole file', () => {
    const file = required(spec.files[0])
    const { rows, lines } = runRead(file)
    expect(rows.map(({ code }) => code)).toEqual(file.code)
    expect(lines[file.path]).toHaveLength(file.code.length)
  })

  it('count the tokens of what they return', () => {
    expect(countTokens('')).toBe(0)
    expect(countTokens('12345')).toBe(2)
    const found = runGlob(spec.files, 'src/pricing/*')
    expect(found.tokens).toBe(countTokens(found.names.join('\n')))
  })
})

describe('findText', () => {
  it('gives the first line of each place', () => {
    const code = ['a', 'b', 'a', 'b', 'c']
    expect(findText(code, ['a'])).toEqual([0, 2])
    expect(findText(code, ['a', 'b'])).toEqual([0, 2])
    expect(findText(code, ['b', 'c'])).toEqual([3])
    expect(findText(code, ['x'])).toEqual([])
  })
})

describe('runEdit', () => {
  const codeOf = (
    files: typeof spec.files | readonly (typeof spec.files)[0][],
  ) => files.find(({ path }) => path === AMOUNTS)?.code.join('\n')

  it('fails when the text is there twice, and changes nothing', () => {
    const { times, isDone, files } = runEdit(
      spec.files,
      AMOUNTS,
      editOf('line'),
    )
    expect([times, isDone]).toEqual([2, false])
    expect(files).toBe(spec.files)
  })

  it('changes every match with replace_all', () => {
    const { isDone, files } = runEdit(spec.files, AMOUNTS, editOf('every'))
    expect(isDone).toBe(true)
    expect(codeOf(files)).not.toContain('0.08')
  })

  it('changes one line when the text is there once', () => {
    const { times, lines, files } = runEdit(
      spec.files,
      AMOUNTS,
      editOf('function'),
    )
    expect(times).toBe(1)
    expect(lines).toEqual({ [AMOUNTS]: [6] })
    expect(codeOf(files)).toContain('0.08')
    expect(codeOf(files)).toContain('0.09')
  })

  it('fails when the text is not there', () => {
    const edit = { ...editOf('line'), from: ['nothing like this'] }
    const result = runEdit(spec.files, AMOUNTS, edit)
    expect([result.times, result.isDone]).toEqual([0, false])
  })
})

describe('the callers', () => {
  const step = required(stepOfKind(spec, 'calls'))

  it('are found by each name, without the definition or the export', () => {
    expect(
      findCallers(spec.files, step.names).map(({ path, name }) => [path, name]),
    ).toEqual([
      ['src/emails/receipt.ts', 'bookingFee'],
      ['src/sales/cart.ts', 'bookingFee'],
      ['src/sales/groups.ts', 'bookingFee'],
      ['src/sales/refunds.ts', 'serviceFee'],
    ])
    expect(findExporter(spec.files, step)).toBe('src/pricing/index.ts')
  })

  it('count once their call is in the context', () => {
    expect(callersSeen(play(FOUND), step)).toEqual(['src/sales/refunds.ts'])
  })
})

describe('the first step', () => {
  it('is answered by the search that finds the line', () => {
    const state = play(FOUND)
    expect(state.isSolved).toBe(true)
    expect(state.outcome).toEqual({ kind: 'solved', tool: 'grep', files: 0 })
  })

  it('is not answered by names', () => {
    expect(play(['glob', '**/*serviceFee*']).outcome).toEqual({
      kind: 'nothing',
      tool: 'glob',
    })
    const state = play(['glob', 'src/pricing/*'])
    expect(state.isSolved).toBe(false)
    expect(state.outcome?.kind).toBe('elsewhere')
  })

  it('is answered by opening everything, at many times the cost', () => {
    const state = play(['read', EVERY_FILE])
    expect(state.outcome).toEqual({ kind: 'solved', tool: 'read', files: 12 })
    expect(state.spent).toHaveLength(12)
    expect(tokensOf(state)).toBe(costOfAll(spec.files))
    expect(tokensOf(state)).toBeGreaterThan(20 * tokensOf(play(FOUND)))
  })

  it('does not let Edit go first, and does not charge for it', () => {
    const state = play(['edit', 'function'])
    expect(state.outcome).toEqual({ kind: 'early' })
    expect(tokensOf(state)).toBe(0)
  })

  it('has to be answered before the next one', () => {
    expect(play('next').step).toBe(0)
    expect(play('answer')).toEqual(startExplorer(spec))
  })
})

describe('the step of the callers', () => {
  it('says what is missing when the reader answers too early', () => {
    const state = play(FOUND, 'next', 'answer')
    expect(state.isSolved).toBe(false)
    expect(state.outcome).toEqual({
      kind: 'missing',
      files: [
        'src/emails/receipt.ts',
        'src/sales/cart.ts',
        'src/sales/groups.ts',
      ],
      byAlias: true,
    })
  })

  it('names the other name when only that one was searched', () => {
    const state = play(
      ['read', AMOUNTS],
      'next',
      ['grep', 'bookingFee'],
      'answer',
    )
    expect(state.outcome).toEqual({
      kind: 'missing',
      files: ['src/sales/refunds.ts'],
      byAlias: false,
    })
  })

  it('shows the second name to who opens the file that exports it', () => {
    const state = play(FOUND, 'next', ['read', 'src/pricing/index.ts'])
    expect(state.outcome).toEqual({ kind: 'alias' })
  })

  it('is complete with both names', () => {
    const state = play(FOUND, 'next', ['grep', 'bookingFee'])
    expect(state.outcome?.kind).toBe('more')
    expect(state.isSolved).toBe(false)
    expect(answerCallers(spec, state).outcome).toEqual({ kind: 'complete' })
  })
})

describe('the edit', () => {
  it('needs the whole text in the context', () => {
    const state = play(...TRACED, ['edit', 'function'])
    expect(state.outcome).toEqual({ kind: 'blind' })
    expect(tokensOf(state)).toBe(tokensOf(play(...TRACED)))
    expect(play(...READ).outcome).toEqual({ kind: 'ready' })
  })

  it('can be tried again after each mistake', () => {
    const twice = play(...READ, ['edit', 'line'])
    expect(twice.outcome).toEqual({ kind: 'repeated', times: 2 })
    expect(twice.clash).toEqual({ [AMOUNTS]: [6, 11] })
    const spilled = runTool(spec, twice, 'edit', 'every')
    expect(spilled.outcome).toEqual({ kind: 'spilled', times: 2 })
    expect(spilled.files).toEqual(spec.files)
    const done = runTool(spec, spilled, 'edit', 'function')
    expect(done.isSolved).toBe(true)
    expect(done.changed).toEqual({ [AMOUNTS]: [6] })
    expect(done.clash).toEqual({})
  })

  it('happens once, and the searches see it', () => {
    const state = play(...CHANGED)
    expect(runTool(spec, state, 'edit', 'line').outcome).toEqual({
      kind: 'late',
    })
    expect(runGrep(state.files, '0.09').names).toEqual([AMOUNTS])
  })
})

describe('the job', () => {
  it('is done under the limit by searching first, and stays done', () => {
    const before = play(...CHANGED)
    expect(before.metWith).toBeNull()
    const done = runTool(spec, before, 'glob', '**/*.test.ts')
    expect(done.metWith).toBe(395)
    const later = runTool(spec, done, 'read', EVERY_FILE)
    expect(later.outcome).toEqual({ kind: 'extra' })
    expect(later.metWith).toBe(395)
  })

  it('is done past the limit by opening everything', () => {
    const state = play(
      ['read', EVERY_FILE],
      'next',
      'answer',
      'next',
      ['edit', 'function'],
      'next',
    )
    expect(state.isSolved).toBe(true)
    expect(state.outcome).toEqual({ kind: 'known' })
    expect(state.metWith).toBeNull()
  })

  it('offers Read the files a search gave, not the ones it opened', () => {
    expect(play(FOUND).found).toHaveLength(3)
    expect(play(['read', EVERY_FILE]).found).toEqual([])
  })
})
