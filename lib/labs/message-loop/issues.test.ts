import { describe, expect, it } from 'vitest'

import { messageLoopIssues } from '@/lib/labs/message-loop/issues'
import { MessageLoopSpecSchema } from '@/lib/labs/message-loop/schema'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('message-loop', 'agentic-loop')
const { responses } = spec

const problems = (changed: unknown): string[] =>
  MessageLoopSpecSchema.safeParse(changed).error?.issues.map(
    ({ message }) => message,
  ) ?? []

describe('messageLoopIssues', () => {
  it('finds nothing wrong with the settings of the lesson', () => {
    expect(problems(spec)).toEqual([])
    expect(messageLoopIssues(spec)).toEqual([])
  })

  it('reports a loop that never ends', () => {
    expect(
      messageLoopIssues({ ...spec, responses: responses.slice(0, 3) }),
    ).toEqual(['Following `stop_reason` takes the answer to the customer'])
  })

  it('reports a loop that ends with the first button', () => {
    expect(
      messageLoopIssues({ ...spec, responses: responses.slice(3) }),
    ).toEqual(['Nobody gets there with the same button every time'])
  })
})

describe('the settings', () => {
  const change = (at: number, changes: object) => ({
    ...spec,
    responses: responses.map((response, index) =>
      index === at ? { ...response, ...changes } : response,
    ),
  })

  it('end once, at the end', () => {
    const message = 'Every response calls a tool, except the last one'
    expect(problems({ ...spec, responses: responses.slice(0, 3) })).toContain(
      message,
    )
    expect(problems(change(0, { calls: [] }))).toContain(message)
  })

  it('have a response with two calls, the only one to run in part', () => {
    expect(
      problems(change(1, { calls: responses[0]?.calls, slip: 'continue' })),
    ).toEqual(['One response makes two calls'])
    expect(problems(change(0, { slip: 'partial' }))).toEqual([
      'Only two calls can be run in part',
    ])
  })

  it.each([1, 3])('do not count rounds in response %i', (at) => {
    expect(problems(change(at, { slip: 'cap' }))).toEqual([
      'Counting rounds tempts from the third one, while work is left',
    ])
  })

  it('say what ending too early costs', () => {
    const message = 'A response that calls a tool says what ending there costs'
    expect(problems(change(2, { early: undefined }))).toEqual([message])
    expect(problems(change(3, { early: responses[0]?.early }))).toEqual([
      message,
    ])
  })

  it('take an input only when it is a JSON object', () => {
    const [call] = responses[0]?.calls ?? []
    for (const input of ['Trocha 29', '["Trocha 29"]', '{bike: 29}'])
      expect(problems(change(0, { calls: [{ ...call, input }] }))).toEqual([
        'An input is a JSON object',
      ])
  })
})
