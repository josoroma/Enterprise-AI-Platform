import { describe, expect, it } from 'vitest'

import { labIssues } from '@/lib/labs/issues'
import { LAB_USES } from '@/lib/testing/lab-sample'

describe('labIssues', () => {
  it.each(
    LAB_USES.map(({ lesson, section = '', spec }) => [
      [spec.id, lesson, section].filter(Boolean).join(' in '),
      spec,
    ]),
  )('has nothing to say about %s', (_, spec) => {
    expect(labIssues(spec)).toEqual([])
  })
})
