import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import path from 'node:path'

import { afterAll, describe, expect, it } from 'vitest'

const SCRIPT = path.join(import.meta.dirname, 'facts.mjs')
const folder = mkdtempSync(path.join(tmpdir(), 'facts-test-'))
const file = path.join(folder, 'constants.ts')

const COPY = `export const TEXT = {
  id: 'first',
  correct: true,
  body: {
    es: 'Amazon Titan Text Embeddings V2, leído el 15 de mayo de 2026: 21 caracteres y 23 tokens.[^titan] Claude Agent SDK.',
    en: 'You may read the [[token|tokens]] of step {step} with \`id\`, as of May 15, 2026.',
  },
}
`

const run = (mode: string, target = file) =>
  spawnSync(process.execPath, [SCRIPT, mode, target], {
    encoding: 'utf8',
    // Snapshots go to the temporary folder. Keep the test's own with its files.
    env: { ...process.env, TMPDIR: folder },
  })

/** Edits the copy after a snapshot and compares. */
const compareAfter = (before: string, after: string) => {
  expect(COPY).toContain(before)
  writeFileSync(file, COPY)
  expect(run('save').status).toBe(0)
  writeFileSync(file, COPY.replace(before, after))
  return run('compare')
}

afterAll(() => rmSync(folder, { recursive: true }))

// Each test starts several processes, which a busy machine can take seconds to do.
describe('facts.mjs', { timeout: 30_000 }, () => {
  it.each([
    ['a month', 'mayo', 'junio'],
    ['an English month', 'May 15', 'June 15'],
    ['an AWS name', 'Amazon Titan Text', 'Amazon Nova Multimodal'],
    ['a name of Anthropic', 'Claude Agent SDK', 'Claude SDK'],
    [
      'two numbers that trade places',
      '21 caracteres y 23',
      '23 caracteres y 21',
    ],
    ['a slot', '{step}', '{paso}'],
    ['a citation', '[^titan]', ''],
    ['a term link', '[[token|', '[[vector|'],
    ['code', '`id`', '`key`'],
    ['an id', "'first'", "'second'"],
    ['a right answer', 'true', 'false'],
  ])('reports %s', (_, before, after) => {
    const { status, stderr } = compareAfter(before, after)
    expect(stderr).toContain('1 protected values changed')
    expect(status).toBe(1)
  })

  it.each([
    ['You may read', 'Here are'],
    ['leído el', 'según su página el'],
  ])('accepts a rewording of "%s"', (before, after) => {
    expect(compareAfter(before, after).status).toBe(0)
  })

  it('says what to do with a folder or without a snapshot', () => {
    const other = path.join(folder, 'other.ts')
    writeFileSync(other, COPY)
    for (const [result, message] of [
      [run('save', folder), 'one file at a time'],
      [run('compare', other), 'Run save before editing'],
    ] as const) {
      expect(result.stderr).toContain(message)
      expect(result.status).toBe(2)
    }
  })
})
