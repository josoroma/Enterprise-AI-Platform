import { ESLint } from 'eslint'
import { describe, expect, it } from 'vitest'

const eslint = new ESLint()

/** The project rules a file breaks, without writing it to disk. */
const broken = async (filePath: string, code: string): Promise<string[]> => {
  const [result] = await eslint.lintText(code, { filePath })
  return [
    ...new Set(
      (result?.messages ?? []).flatMap(({ ruleId }) =>
        ruleId?.startsWith('project/') ? [ruleId.slice(8)] : [],
      ),
    ),
  ]
}

describe('project rules', { timeout: 30_000 }, () => {
  it.each([
    ['file-names', 'lib/area/BadName.ts', 'export const a = 1'],
    ['named-exports', 'lib/area/utils.ts', 'export default 1'],
    ['alias-imports', 'lib/area/utils.ts', "export * from '../other/utils'"],
    [
      'one-component',
      'components/area/one-thing.tsx',
      'export const OneThing = () => <p />\nexport const Other = () => <p />',
    ],
    [
      'one-component',
      'components/area/one-thing.tsx',
      'const helper = () => 1\nexport const OneThing = () => <p>{helper()}</p>',
    ],
    [
      'stateless-components',
      'components/area/one-thing.tsx',
      "import { useState } from 'react'\nexport const OneThing = () => <p>{useState(1)[0]}</p>",
    ],
    [
      'one-hook',
      'hooks/use-thing.ts',
      'export const useThing = () => 1\nexport const useOther = () => 2',
    ],
    [
      'deterministic-render',
      'lib/area/utils.ts',
      'export const now = () => Date.now()',
    ],
    [
      'deterministic-render',
      'hooks/use-thing.ts',
      'export const useThing = () => Math.random()',
    ],
    [
      'server-only-content',
      'hooks/use-thing.ts',
      "import { COURSES } from '@/lib/catalog/constants'\nexport const useThing = () => COURSES",
    ],
    [
      'server-only-content',
      'lib/area/utils.ts',
      "import { COURSES } from '@/lib/catalog/constants'\nexport const count = COURSES.length",
    ],
    [
      'server-only-content',
      'lib/area/utils.ts',
      "export { COURSES } from '@/lib/catalog/constants'",
    ],
    [
      'server-only-content',
      'app/(es)/page.tsx',
      "'use client'\nimport { COURSES } from '@/lib/catalog/constants'\nconst Page = () => <p>{COURSES.length}</p>\nexport default Page",
    ],
    [
      'server-only-content',
      'hooks/use-thing.ts',
      "import { labSample } from '@/lib/testing/lab-sample'\nexport const useThing = () => labSample",
    ],
    [
      'checks-stay-out',
      'hooks/use-one-thing-lab.ts',
      "import { LabSpecSchema } from '@/lib/labs/schema'\nexport const useOneThingLab = () => LabSpecSchema",
    ],
    [
      'checks-stay-out',
      'lib/labs/one-thing/utils.ts',
      "import { everyRun } from '@/lib/labs/one-thing/issues'\nexport const count = () => everyRun().length",
    ],
    [
      'checks-stay-out',
      'hooks/use-one-thing-lab.ts',
      "import { KeySchema } from '@/lib/labs/settings'\nexport const useOneThingLab = () => KeySchema",
    ],
    [
      'checks-stay-out',
      'lib/labs/one-thing/settings.ts',
      "import { z } from 'zod'\nexport const NameSchema = z.string()",
    ],
    [
      'checks-stay-out',
      'lib/content/utils.ts',
      "import { labIssues } from '@/lib/labs/issues'\nexport const issues = labIssues",
    ],
    [
      'checks-stay-out',
      'components/area/one-thing.tsx',
      "import { z } from 'zod'\nexport const OneThing = () => <p>{z.string().parse('a')}</p>",
    ],
    [
      'theme-colors',
      'components/area/one-thing.tsx',
      "export const OneThing = () => <p className='bg-blue-500' />",
    ],
    [
      'theme-colors',
      'components/area/one-thing.tsx',
      "export const OneThing = () => <rect fill='#ff0000' />",
    ],
    [
      'theme-colors',
      'components/area/one-thing.tsx',
      "export const OneThing = () => <rect fill='#fff' />",
    ],
  ])('%s catches a mistake in %s', async (rule, filePath, code) => {
    expect(await broken(filePath, code)).toContain(rule)
  })

  it.each([
    [
      'components/area/one-thing.tsx',
      "import { useOneThing } from '@/hooks/use-one-thing'\nexport const OneThing = () => { const view = useOneThing(); return <p className='bg-card text-signal'>{view}</p> }",
    ],
    [
      'components/ui/dialog.tsx',
      'export const Dialog = () => <p />\nexport const DialogTitle = () => <p />',
    ],
    [
      'components/area/one-host.tsx',
      "import dynamic from 'next/dynamic'\nconst Part = dynamic(() => import('@/components/area/part'))\nexport const OneHost = () => <Part />",
    ],
    [
      'components/area/one-thing.tsx',
      "export const OneThing = () => <a href='#add'>+</a>",
    ],
    [
      'lib/area/utils.ts',
      "import type { COURSES } from '@/lib/catalog/constants'\nexport const count = (courses: typeof COURSES) => courses.length",
    ],
    [
      'lib/labs/one-thing/utils.ts',
      "import type { LabSpec } from '@/lib/labs/schema'\nexport const idOf = ({ id }: LabSpec) => id",
    ],
    [
      'lib/labs/one-thing/issues.ts',
      "import { LabSpecSchema } from '@/lib/labs/schema'\nexport const isLab = (spec: unknown) => LabSpecSchema.safeParse(spec).success",
    ],
    [
      'lib/labs/settings.ts',
      "import { z } from 'zod'\nexport const KeySchema = z.string()",
    ],
    [
      'lib/labs/one-thing/schema.ts',
      "import { KeySchema } from '@/lib/labs/settings'\nexport const OneThingSpecSchema = KeySchema",
    ],
    ['hooks/use-thing.ts', 'export const useThing = () => Date.now()'],
    ['app/(es)/page.tsx', 'const Page = () => <p />\nexport default Page'],
    [
      'app/(es)/page.tsx',
      "import { COURSES } from '@/lib/catalog/constants'\nconst Page = () => <p>{COURSES.length}</p>\nexport default Page",
    ],
  ])('accepts %s', async (filePath, code) => {
    expect(await broken(filePath, code)).toEqual([])
  })
})
