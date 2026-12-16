import { describe, expect, it } from 'vitest'

import { requestPathIssues } from '@/lib/labs/request-path/issues'
import { labSample } from '@/lib/testing/lab-sample'

describe('requestPathIssues', () => {
  it('reports a goal that does not fit the settings', () => {
    const spec = labSample('request-path', 'from-playground-to-app')
    expect(requestPathIssues({ ...spec, goal: 'each' })).toEqual([
      '`each` has no setting that is best for all, and the other goals do',
    ])
  })

  it('reports a path that opens with its best options', () => {
    const spec = labSample('request-path', 'securing-ai-systems')
    const stations = spec.stations.map((station) => ({
      ...station,
      options: station.options?.toReversed(),
    }))
    expect(requestPathIssues({ ...spec, stations })).toContain(
      'The options the lab opens with are not the best ones',
    )
  })

  it.each([
    // Only one request is left, and the change it needs is all there is to do.
    ['one change settles every request', ['marketing']],
    // The third one needs the changes of the other two at the same time.
    ['a request needs two changes', ['marketing', 'attack', 'both']],
  ])('reports `alone` when %s', (_, ids) => {
    const spec = labSample('request-path', 'securing-ai-systems')
    const [first] = spec.requests
    const outcome = first?.outcomes[0]
    if (!first || !outcome) throw new Error('The sample has no requests')
    const both: typeof first = {
      ...first,
      id: 'both',
      outcomes: [
        { ...outcome, when: { iam: ['least'], guardrail: ['on'] } },
        { ...outcome, when: {}, result: 'bad' },
      ],
    }
    const requests = [...spec.requests, both].filter(({ id }) =>
      ids.includes(id),
    )
    expect(requestPathIssues({ ...spec, requests })).toEqual([
      'In `alone`, one change is enough for each request, and not for all at once',
    ])
  })

  it('reports a request that ends nowhere, and an outcome nobody sees', () => {
    const spec = labSample('request-path', 'securing-ai-systems')
    const [first, ...rest] = spec.requests
    const outcome = first?.outcomes[0]
    if (!first || !outcome) throw new Error('The sample has no requests')
    const open = { ...outcome, when: { iam: ['least'] } }
    expect(
      requestPathIssues({
        ...spec,
        requests: [{ ...first, outcomes: [open] }, ...rest],
      }),
    ).toContain('Every request ends somewhere, whatever the options')
    expect(
      requestPathIssues({
        ...spec,
        requests: [{ ...first, outcomes: [outcome, open] }, ...rest],
      }),
    ).toEqual(['Every outcome happens with some options'])
  })
})
