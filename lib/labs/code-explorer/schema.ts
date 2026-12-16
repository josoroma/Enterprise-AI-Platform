import { z } from 'zod'

import {
  areUnique,
  demand,
  FindingSchema,
  KeySchema,
  textUpTo,
} from '@/lib/labs/settings'

/** Under `src/`, with a name a row of a phone's drawing has room for. */
const PathSchema = z
  .string()
  .max(25)
  .regex(/^src(?:\/[a-z0-9-]+)+(?:\.test)?\.ts$/)

/** One line of code, as short as the panel of a wide lab. */
const CodeSchema = z
  .string()
  .max(72)
  .regex(/^$|\S$/, 'No space at the end')

const FileSchema = z.strictObject({
  path: PathSchema,
  code: z.array(CodeSchema).min(4).max(30),
})

/** Something to ask for. `note` follows what the tool found, when it helps. */
const QuerySchema = z.strictObject({
  text: z.string().min(1).max(20),
  note: textUpTo(120).optional(),
})

/**
 * A call to Edit. `from` is the text it looks for, whole lines in a row, and
 * `to` is what it leaves there.
 */
const EditSchema = z
  .strictObject({
    id: KeySchema,
    label: textUpTo(28),
    from: z.array(CodeSchema.min(1)).min(1).max(3),
    to: z.array(CodeSchema.min(1)).min(1).max(3),
    /** Sends `replace_all: true`, so it changes every match. */
    all: z.literal(true).optional(),
    /** What it means for the program. It follows what Edit did. */
    says: textUpTo(120),
  })
  .refine(
    ({ from, to }) => from.length === to.length,
    'An edit leaves as many lines as it takes',
  )

const step = { id: KeySchema, ask: textUpTo(90) }

/** Answered when that line of that file is in the context. */
const LineStepSchema = z.strictObject({
  ...step,
  kind: z.literal('line'),
  file: PathSchema,
  /** Part of the line, which no other line of the file has. */
  text: CodeSchema.min(1),
})

/**
 * Answered by the reader, who says when every file that calls the function has
 * turned up. `names` has the function's own name and the one it is exported
 * again with.
 */
const CallsStepSchema = z.strictObject({
  ...step,
  kind: z.literal('calls'),
  names: z.tuple([z.string().min(3).max(16), z.string().min(3).max(16)]),
  /** What happens when the answer leaves files out. */
  missed: textUpTo(110),
})

/** Answered by the edit that is right. */
const EditStepSchema = z.strictObject({
  ...step,
  kind: z.literal('edit'),
  file: PathSchema,
  edits: z.array(EditSchema).min(2).max(3),
  right: KeySchema,
})

/** Answered when the path of every file that fits the pattern is known. */
const NamesStepSchema = z.strictObject({
  ...step,
  kind: z.literal('names'),
  pattern: z.string().min(1).max(20),
})

const StepSchema = z.discriminatedUnion('kind', [
  LineStepSchema,
  CallsStepSchema,
  EditStepSchema,
  NamesStepSchema,
])

const hasMatch = (queries: readonly { text: string }[], text: string) =>
  queries.some((query) => query.text === text)

/**
 * A small program, a job in it, and what each tool can be asked. The tools
 * really run on the files. Code, paths and patterns are the same in both
 * editions, so they are plain strings.
 */
export const CodeExplorerSpecSchema = z
  .strictObject({
    id: z.literal('code-explorer'),
    /** Who asks for what, before the first step. */
    story: textUpTo(130),
    files: z.array(FileSchema).min(8).max(12),
    globs: z.array(QuerySchema).min(2).max(4),
    greps: z.array(QuerySchema).min(2).max(4),
    /** One of each kind at most, in the order the reader takes them. */
    steps: z.array(StepSchema).min(2).max(4),
    /** The most tokens the whole job may put in the context. */
    limit: z.int().min(100).max(5000),
    /** What to notice once the job is done under the limit. */
    finding: FindingSchema,
  })
  .superRefine(({ files, globs, greps, steps }, context) => {
    const paths = files.map(({ path }) => path)
    const names = paths.map((path) => path.split('/').at(-1))
    demand(context, [
      [new Set(paths).size === paths.length, 'Two files have the same path'],
      [
        new Set(names).size === names.length,
        'Two files have the same name, and the buttons of Read show only that',
      ],
      [areUnique(steps), 'Two steps have the same id'],
      [
        new Set(steps.map(({ kind }) => kind)).size === steps.length,
        'Two steps are of the same kind',
      ],
      [
        [globs, greps].every(
          (queries) =>
            new Set(queries.map(({ text }) => text)).size === queries.length,
        ),
        'A tool has the same query twice',
      ],
    ])
    for (const item of steps) {
      if (item.kind === 'line')
        demand(context, [
          [paths.includes(item.file), `No file is ${item.file}`],
        ])
      if (item.kind === 'calls')
        demand(
          context,
          item.names.map((name) => [
            hasMatch(greps, name),
            `Grep cannot look for ${name}`,
          ]),
        )
      if (item.kind === 'edit')
        demand(context, [
          [paths.includes(item.file), `No file is ${item.file}`],
          [areUnique(item.edits), 'Two edits have the same id'],
          [
            item.edits.some(({ id }) => id === item.right),
            'The right edit is not on the list',
          ],
        ])
      if (item.kind === 'names')
        demand(context, [
          [
            hasMatch(globs, item.pattern),
            `Glob cannot look for ${item.pattern}`,
          ],
        ])
    }
  })
export type CodeExplorerSpec = z.infer<typeof CodeExplorerSpecSchema>
