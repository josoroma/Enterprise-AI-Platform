import { describe, expect, it } from 'vitest'

import { retentionTimelineIssues } from '@/lib/labs/retention-timeline/issues'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('retention-timeline', 'data-governance')

describe('retentionTimelineIssues', () => {
  it('reports rules no plan can meet', () => {
    const rules = spec.rules.map((rule) =>
      rule.test.kind === 'days' && rule.id === 'cheap'
        ? { ...rule, test: { ...rule.test, max: 90 } }
        : rule,
    )
    expect(retentionTimelineIssues({ ...spec, rules })).toEqual([
      'Some plan meets every rule',
    ])
  })

  it('reports data that would be deleted before it is archived', () => {
    const tracks = spec.tracks.map((track) =>
      track.archive
        ? {
            ...track,
            archive: { ...track.archive, start: 730 },
            delete: { ...track.delete, start: 365 },
          }
        : track,
    )
    expect(retentionTimelineIssues({ ...spec, tracks })).toEqual([
      'The lab opens with deletion after the archive',
    ])
  })

  it('reports rules that are met from the start', () => {
    const rules = spec.rules.filter(({ id }) => id === 'at-hand')
    expect(retentionTimelineIssues({ ...spec, rules })).toEqual([
      'The rules are not all met when the lab opens',
    ])
  })
})
