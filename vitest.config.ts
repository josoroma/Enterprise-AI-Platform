import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: { alias: { '@': import.meta.dirname } },
  oxc: { jsx: { runtime: 'automatic' } },
  test: {
    // Component tests opt in to a DOM with `// @vitest-environment jsdom`.
    environment: 'node',
    include: [
      '{app,components,hooks,lib,eslint}/**/*.test.{ts,tsx}',
      '.claude/skills/review-copy/**/*.test.ts',
    ],
    setupFiles: ['./vitest.setup.ts'],
    // Some labs are played from start to goal, which is slow on a busy machine.
    testTimeout: 20_000,
  },
})
