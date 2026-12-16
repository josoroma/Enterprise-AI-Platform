import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import {
  commandText,
  writeCommand,
  writeOption,
} from '@/lib/labs/command-run/command'
import { findSolutions, startChoices } from '@/lib/labs/command-run/utils'
import { allChoices } from '@/lib/labs/rules'
import { labSample } from '@/lib/testing/lab-sample'

const map = labSample('command-run', 'claude-code-in-ci')
const fares = labSample('command-run', 'coding-team-case')

describe('writeCommand', () => {
  it('opens with the bare command', () => {
    expect(commandText(writeCommand(map, startChoices(map), 'es'))).toBe(
      ['cat change.diff \\', '  | claude "Revise este cambio."'].join('\n'),
    )
  })

  it('opens with the command somebody left', () => {
    expect(commandText(writeCommand(fares, startChoices(fares), 'en'))).toBe(
      [
        'cat change.diff \\',
        '  | claude "Propose tests for this change." \\',
        '  --permission-mode dontAsk \\',
        '  --output-format json \\',
        '  --max-turns 4',
      ].join('\n'),
    )
  })

  it('ends with every piece in its place', () => {
    const [solution = {}] = findSolutions(map)
    expect(commandText(writeCommand(map, solution, 'en'))).toBe(
      [
        'cat previous.json change.diff \\',
        '  | claude -p "Review this change. Report only what is new or still not fixed." \\',
        '  --output-format json \\',
        '  --json-schema "$(cat schema.json)" \\',
        '  --max-turns 15 \\',
        '  --max-budget-usd 1.00',
      ].join('\n'),
    )
  })

  it('puts the timeout before claude', () => {
    expect(
      commandText(writeCommand(map, { start: 'timeout' }, 'en')),
    ).toContain('| timeout 10m claude "Review')
  })

  it.each([map, fares])('is whole with any choice', (spec) => {
    const all = allChoices(
      spec.problems.map(({ id, options }) => ({
        id,
        states: options.map((option) => option.id),
      })),
    )
    for (const locale of LOCALES)
      for (const choices of all) {
        const lines = commandText(writeCommand(spec, choices, locale)).split(
          '\n',
        )
        // Only the last line has no backslash, or the shell would cut it there.
        expect(lines.map((line) => line.endsWith(' \\'))).toEqual(
          lines.map((_, index) => index < lines.length - 1),
        )
        // The quotes of the prompt and of the schema are closed.
        for (const line of lines)
          expect((line.match(/"/g) ?? []).length % 2).toBe(0)
        expect(lines.join('\n')).not.toMatch(/ {2,}\S.* {2,}\S|undefined/)
      }
  })
})

describe('writeOption', () => {
  const codeOf = (part: string, id: string) => {
    const option = map.problems
      .find((problem) => problem.id === part)
      ?.options.find((item) => item.id === id)
    if (!option) throw new Error(`There is no ${id} in ${part}`)
    return writeOption(option, 'es')
  }

  it('shows each thing it adds on a line', () => {
    expect(codeOf('start', 'timeout')).toEqual(['timeout 10m'])
    expect(codeOf('start', 'ask')).toEqual(['«No haga preguntas.»'])
    expect(codeOf('limits', 'caps')).toEqual([
      '--max-turns 15',
      '--max-budget-usd 1.00',
    ])
    expect(codeOf('context', 'earlier')).toEqual([
      'cat previous.json …',
      '«Informe solo lo nuevo o lo que siga sin arreglar.»',
    ])
  })
})
