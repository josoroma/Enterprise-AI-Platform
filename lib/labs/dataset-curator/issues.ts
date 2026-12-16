import { countRight, isCurated } from '@/lib/labs/dataset-curator/state'
import { bestActions, problemsLeft } from '@/lib/labs/dataset-curator/utils'
import { unmet } from '@/lib/labs/rules'
import type { DatasetCuratorSpec } from '@/lib/labs/schema'

export const datasetCuratorIssues = (spec: DatasetCuratorSpec): string[] =>
  unmet([
    [
      isCurated(spec, bestActions(spec.examples)),
      'Keeping, fixing and removing as their problems ask makes every test right',
    ],
    [
      problemsLeft(spec.examples, {}).length > 0 &&
        countRight(spec, {}) < spec.tests.length,
      'With every example kept as it is, some test fails',
    ],
  ])
