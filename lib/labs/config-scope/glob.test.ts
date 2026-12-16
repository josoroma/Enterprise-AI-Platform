import { describe, expect, it } from 'vitest'

import { matchesGlob } from '@/lib/labs/config-scope/glob'

describe('matchesGlob', () => {
  // The first five are the examples of the documentation of Claude Code.
  it.each([
    ['**/*.ts', ['a.ts', 'src/deep/a.ts'], ['a.tsx', 'src/a.js']],
    ['src/**/*', ['src/a.ts', 'src/deep/b.md'], ['a.ts', 'lib/src/a.ts']],
    ['*.md', ['README.md', 'docs/guide.md'], ['README.mdx']],
    ['/*.md', ['README.md'], ['docs/guide.md']],
    [
      'src/components/*.tsx',
      ['src/components/a.tsx'],
      ['src/components/b/a.tsx'],
    ],
    ['src/**/*.{ts,tsx}', ['src/a.ts', 'src/b/a.tsx'], ['src/a.js']],
    ['**/*.test.ts', ['api/total.test.ts'], ['api/total.ts', 'api/testXts']],
    ['tests/**/*', ['tests/a.ts'], ['api/total.test.ts', 'api/tests/a.ts']],
    ['v?.ts', ['v1.ts'], ['v10.ts']],
  ])('%s', (glob, matches, others) => {
    for (const file of matches)
      expect([file, matchesGlob(glob, file)]).toEqual([file, true])
    for (const file of others)
      expect([file, matchesGlob(glob, file)]).toEqual([file, false])
  })
})
