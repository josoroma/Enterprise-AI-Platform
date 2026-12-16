import { describe, expect, it } from 'vitest'

import { sessionTreeIssues } from '@/lib/labs/session-tree/issues'
import { SessionTreeSpecSchema } from '@/lib/labs/session-tree/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('session-tree', 'resuming-and-forking')
const [nextDay, teammate, twoFixes] = spec.cases
if (!nextDay || !teammate || !twoFixes) throw new Error('The sample changed')

describe('sessionTreeIssues', () => {
  it('finds nothing wrong in the lesson that uses it', () => {
    expect(sessionTreeIssues(spec)).toEqual([])
  })

  it('reports a way that is never right, and changes nobody has to tell', () => {
    expect(sessionTreeIssues({ ...spec, cases: [nextDay, twoFixes] })).toEqual([
      'fresh: it is right in some situation',
      'In some situation the session has to know what changed',
    ])
  })
})

describe('SessionTreeSpecSchema', () => {
  const read = (item: object) =>
    SessionTreeSpecSchema.safeParse({
      ...spec,
      cases: [nextDay, teammate, item],
    })
  const messages = (item: object) =>
    read(item).error?.issues.map(({ message }) => message) ?? []

  it('takes the settings of the lesson', () => {
    expect(SessionTreeSpecSchema.safeParse(spec).success).toBe(true)
  })

  it('rejects files the session did not read, and one file alone', () => {
    expect(
      messages({ ...teammate, id: 'x', changed: ['stock.sql', 'other.py'] }),
    ).toEqual(['x: the files that changed are files the session read'])
    expect(messages({ ...teammate, id: 'x', changed: ['stock.sql'] })).toEqual([
      'x: no file changed, or at least two',
    ])
  })

  it('rejects an end that is missing or that nobody can reach', () => {
    const { told, ...ends } = teammate.ends
    expect(messages({ ...teammate, id: 'x', ends })).toHaveLength(1)
    expect(
      messages({ ...nextDay, id: 'x', ends: { ...nextDay.ends, told } }),
    ).toEqual(['x: there is something to tell only when files changed'])
  })

  it('compares ideas only from an analysis that is still true', () => {
    expect(messages({ ...teammate, id: 'x', compares: true })).toEqual([
      'x: two ideas are compared from an analysis that is still true',
    ])
    expect(messages({ ...nextDay, id: 'x', isForked: true })).toEqual([
      'x: the fork changed files',
    ])
    expect(messages(nextDay)).toEqual(['Each situation has its own id'])
  })
})
