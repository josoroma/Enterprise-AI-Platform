// Checks that editing copy did not change its numbers, dates, company names,
// citations, term links, {slots}, code, ids or right answers.
// Usage: node facts.mjs save|compare <file.ts>
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join, resolve } from 'node:path'

import ts from 'typescript'

const [mode, target] = process.argv.slice(2)
if (!['save', 'compare'].includes(mode) || !target) {
  console.error('Usage: node facts.mjs save|compare <file.ts>')
  process.exit(2)
}

const file = resolve(target)
const folder = join(tmpdir(), 'review-copy')
const name = createHash('sha256').update(file).digest('hex').slice(0, 16)
const snapshot = join(folder, `${name}.json`)

const PROTECTED = [
  ['number', /\d+(?:[.,]\d+)*\s?%?/g],
  ['citation', /\[\^[a-z0-9-]+\]/g],
  ['term', /\[\[[a-z0-9-]+(?=\|)/g],
  ['code', /`[^`]+`/g],
  ['slot', /\{\w+\}/g],
  ['name', /\b(?:AWS|Amazon|Claude|Anthropic)(?: [A-Z][\w-]*)*/g],
  [
    'month',
    // "May" is also a verb, so it counts only before a day or a year.
    /\b(?:enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|January|February|March|April|May(?= \d)|June|July|August|September|October|November|December)\b/g,
  ],
]

/** Numbers keep their order, so two values cannot trade places unseen. */
const list = (kind, matches) =>
  (kind === 'number' ? matches : matches.sort()).join(' ')

/** Every string and literal, with the path of keys and ids that leads to it. */
const collect = () => {
  const source = ts.createSourceFile(
    file,
    readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
  )
  const facts = {}
  const idOf = (node) =>
    ts.isObjectLiteralExpression(node)
      ? node.properties.find(
          (item) =>
            ts.isPropertyAssignment(item) && item.name.getText() === 'id',
        )?.initializer.text
      : undefined
  const visit = (node, path) => {
    if (ts.isVariableDeclaration(node) && node.initializer)
      return visit(node.initializer, [node.name.getText()])
    if (ts.isObjectLiteralExpression(node)) {
      for (const item of node.properties)
        if (ts.isPropertyAssignment(item))
          visit(item.initializer, [...path, item.name.getText()])
      return
    }
    if (ts.isArrayLiteralExpression(node)) {
      node.elements.forEach((item, index) =>
        visit(item, [...path, idOf(item) ?? String(index)]),
      )
      return
    }
    if (ts.isStringLiteralLike(node)) {
      const key = path.join('.')
      if (!/\.(?:es|en)$/.test(key)) facts[key] = node.text
      else
        for (const [kind, pattern] of PROTECTED)
          facts[`${key} (${kind})`] = list(
            kind,
            (node.text.match(pattern) ?? []).map((match) => match.trim()),
          )
      return
    }
    if (
      node.kind === ts.SyntaxKind.TrueKeyword ||
      node.kind === ts.SyntaxKind.FalseKeyword ||
      ts.isNumericLiteral(node)
    ) {
      facts[path.join('.')] = node.getText()
      return
    }
    ts.forEachChild(node, (child) => visit(child, path))
  }
  visit(source, [])
  return facts
}

if (!existsSync(file) || !file.endsWith('.ts')) {
  console.error(`${target} is not a .ts file. Pass one file at a time.`)
  process.exit(2)
}
if (mode === 'compare' && !existsSync(snapshot)) {
  console.error(`No snapshot of ${target}. Run save before editing.`)
  process.exit(2)
}

const now = collect()
if (mode === 'save') {
  mkdirSync(folder, { recursive: true })
  writeFileSync(snapshot, JSON.stringify(now))
  console.log(`Saved ${Object.keys(now).length} facts from ${target}`)
  process.exit(0)
}

const before = JSON.parse(readFileSync(snapshot, 'utf8'))
const changed = [...new Set([...Object.keys(before), ...Object.keys(now)])]
  .filter((key) => (before[key] ?? '') !== (now[key] ?? ''))
  .map((key) => `${key}\n  before: ${before[key]}\n  now:    ${now[key]}`)
if (changed.length === 0) {
  console.log(
    `${Object.keys(now).length} protected values match. Read the diff for units, negations and weaker claims.`,
  )
  process.exit(0)
}
console.error(`${changed.length} protected values changed:\n`)
console.error(changed.join('\n'))
process.exit(1)
