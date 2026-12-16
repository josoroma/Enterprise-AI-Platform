import { describe, expect, it } from 'vitest'

import { commandRunIssues } from '@/lib/labs/command-run/issues'
import {
  type CommandRunSpec,
  CommandRunSpecSchema,
} from '@/lib/labs/command-run/schema'
import { labSample } from '@/lib/testing/lab-sample'

const SAMPLES: [string, CommandRunSpec][] = [
  ['claude-code-in-ci', labSample('command-run', 'claude-code-in-ci')],
  ['coding-team-case', labSample('command-run', 'coding-team-case')],
]

type Problem = CommandRunSpec['problems'][number]

const change = (
  spec: CommandRunSpec,
  id: Problem['id'],
  edit: (problem: Problem) => Problem,
): CommandRunSpec => ({
  ...spec,
  problems: spec.problems.map((problem) =>
    problem.id === id ? edit(problem) : problem,
  ),
})

describe.each(SAMPLES)('%s', (_, spec) => {
  it('has one command that serves the three runs, and opens with another', () => {
    expect(commandRunIssues(spec)).toEqual([])
  })

  it('reports a cap too low for the normal runs', () => {
    const low = change(spec, 'limits', (problem) => ({
      ...problem,
      options: problem.options.map((option) =>
        option.id === 'caps'
          ? { ...option, adds: { flags: ['--max-turns 2'] } }
          : option,
      ),
    }))
    expect(commandRunIssues(low)).toContain(
      'One command makes the three runs end well, and no other does',
    )
  })

  it('reports a second right answer', () => {
    const two = change(spec, 'start', (problem) => ({
      ...problem,
      options: [
        ...problem.options,
        ...problem.options
          .filter(({ id }) => id === 'print')
          .map((option) => ({ ...option, id: 'again' })),
      ],
    }))
    expect(commandRunIssues(two)).toHaveLength(1)
  })

  it('reports a problem that opens solved', () => {
    const solved = change(spec, 'start', (problem) => ({
      ...problem,
      start: 'print',
    }))
    expect(commandRunIssues(solved)).toEqual([
      'Each part of the command opens with its problem to solve',
    ])
  })
})

describe('the schema', () => {
  const [, spec] = SAMPLES[0] ?? []
  const parse = (value: unknown) =>
    CommandRunSpecSchema.safeParse(value).error?.issues.map(
      ({ message }) => message,
    ) ?? []

  it('takes the samples as they are', () => {
    for (const [, sample] of SAMPLES) expect(parse(sample)).toEqual([])
  })

  it('wants each part once', () => {
    if (!spec) throw new Error('There is no sample')
    const [first, , ...rest] = spec.problems
    expect(parse({ ...spec, problems: [first, first, ...rest] })).toContain(
      'Each part of the command has one problem',
    )
  })

  it('keeps -p and timeout in their part, and files in theirs', () => {
    if (!spec) throw new Error('There is no sample')
    const adding = (id: Problem['id'], adds: object) =>
      parse(
        change(spec, id, (problem) => ({
          ...problem,
          options: problem.options.map((option, index) =>
            index === 0 ? { ...option, adds } : option,
          ),
        })),
      )
    expect(adding('output', { flags: ['-p'] })).toContain(
      'Only the part `start` has `-p` and `timeout`',
    )
    expect(adding('limits', { before: 'timeout 5m' })).toContain(
      'Only the part `start` has `-p` and `timeout`',
    )
    expect(adding('start', { file: 'notes.md' })).toContain(
      'Only the part `context` gives Claude a file',
    )
    expect(adding('start', {})).toContain('An option adds something')
  })

  it('wants a run with no end and one with something to repeat', () => {
    if (!spec) throw new Error('There is no sample')
    const tame = spec.runs.map((run) => ({ ...run, turns: 5, known: 0 }))
    expect(parse({ ...spec, runs: tame })).toEqual([
      'One run never ends, so a limit has something to stop',
      'One run finds something that already has a comment',
    ])
  })
})
