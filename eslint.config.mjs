import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

import { projectRules } from './eslint/project-rules.mjs'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['{app,components,hooks,lib}/**/*.{ts,tsx}'],
    plugins: { project: projectRules },
    rules: {
      ...Object.fromEntries(
        Object.keys(projectRules.rules).map((name) => [
          `project/${name}`,
          'error',
        ]),
      ),
      '@typescript-eslint/no-explicit-any': 'error',
      '@typescript-eslint/consistent-type-imports': 'error',
    },
  },
  globalIgnores(['.next/**', 'out/**', 'next-env.d.ts', '.claude/**']),
])

export default eslintConfig
