import { unmet } from '@/lib/labs/rules'
import type { RetryLoopSpec } from '@/lib/labs/retry-loop/schema'

export const retryLoopIssues = ({ cases }: RetryLoopSpec): string[] => [
  ...unmet([
    [
      (['slip', 'absent', 'conflict'] as const).every((cause) =>
        cases.some((item) => item.cause === cause),
      ),
      'Some cases need a retry, one lacks the data and one contradicts itself',
    ],
  ]),
  ...cases.flatMap((item) => {
    const { id, cause, document, fields, flag, same, again, exact } = item
    const flagged = fields.find((field) => field.id === flag)
    /** Whether the line a field comes from says this. True without a line. */
    const isCopied = (key: string, value: string) => {
      const from = fields.find((field) => field.id === key)?.from
      const line = document.find((one) => one.id === from)
      return line === undefined || line.value.es.startsWith(value)
    }
    return unmet([
      [
        [same, again].every(({ error }) => error !== undefined),
        `${id}: a request that does not say what failed fails again`,
      ],
      [
        cause !== 'slip' ||
          (exact.error === undefined &&
            exact.untrue === undefined &&
            exact.values?.[flag] !== undefined),
        `${id}: the exact error corrects the field that fails`,
      ],
      [
        cause === 'slip' ||
          exact.error !== undefined ||
          exact.untrue !== undefined,
        `${id}: no retry solves what the document cannot answer`,
      ],
      [
        cause !== 'absent' || flagged?.from === undefined,
        `${id}: no line has the data that is absent`,
      ],
      [
        cause !== 'conflict' ||
          fields.every((field) => isCopied(field.id, field.value.es)),
        `${id}: the document contradicts itself, and the fields copy it well`,
      ],
      [
        exact.untrue === undefined ||
          exact.untrue.some(
            (key) => !isCopied(key, exact.values?.[key]?.es ?? ''),
          ),
        `${id}: what is untrue is not what the document says`,
      ],
    ])
  }),
]
