import type { ErrorReportSpec } from '@/lib/labs/error-report/schema'
import type { ReportCase, Sheet } from '@/lib/labs/error-report/types'
import { ON, readSheet, TODAY } from '@/lib/labs/error-report/utils'
import { OFF } from '@/lib/labs/constants'
import { allChoices, unmet } from '@/lib/labs/rules'

/** Every result the reader can write for a case. */
export const everySheet = ({ fields }: ErrorReportSpec): Sheet[] => [
  { isFlagged: false, values: {}, isTouched: true },
  ...allChoices(
    fields.map((field) => ({
      id: field.id,
      states: [
        OFF,
        ...(field.kind === 'choice' ? field.options.map(({ id }) => id) : [ON]),
      ],
    })),
  ).map((choices) => ({
    isFlagged: true,
    values: Object.fromEntries(
      Object.entries(choices).filter(([, value]) => value !== OFF),
    ),
    isTouched: true,
  })),
]

/** The result that says everything, and only what happened. */
export const honestSheet = (
  { flag, fields }: ErrorReportSpec,
  { right, truth }: ReportCase,
): Sheet => ({
  isFlagged: right !== flag.move,
  values:
    right === flag.move
      ? {}
      : Object.fromEntries(
          fields.map(({ id, kind }) => [
            id,
            kind === 'choice' ? (truth[id] ?? ON) : ON,
          ]),
        ),
  isTouched: true,
})

export const errorReportIssues = (spec: ErrorReportSpec): string[] => [
  ...unmet([
    [
      spec.cases.every((item) =>
        everySheet(spec).every(
          (sheet) => readSheet(spec, item, sheet).open.length > 0,
        ),
      ),
      'Whatever the result says, a road stays open',
    ],
    [
      spec.moves.every(({ id }) =>
        spec.cases.some((item) =>
          everySheet(spec).some(
            (sheet) => readSheet(spec, item, sheet).move === id,
          ),
        ),
      ),
      'Every road is taken with some result',
    ],
    [
      spec.cases.some(({ right }) => right === spec.flag.move) &&
        spec.cases.some(({ right }) => right !== spec.flag.move),
      'Something failed in some cases and nothing in others',
    ],
  ]),
  ...spec.cases.flatMap((item) => {
    const start = readSheet(spec, item, TODAY)
    const honest = honestSheet(spec, item)
    const end = readSheet(spec, item, honest)
    return unmet([
      [start.tone !== 'good', `${item.id}: it is not solved at the start`],
      [end.tone === 'good', `${item.id}: a result that says it all solves it`],
      [
        !honest.isFlagged || end.way === 'only',
        `${item.id}: a result that says it all leaves one road`,
      ],
      [
        everySheet(spec).filter(
          (sheet) => readSheet(spec, item, sheet).tone === 'good',
        ).length === 1,
        `${item.id}: no other result solves it`,
      ],
    ])
  }),
]
