import { describe, expect, it } from 'vitest'

import { toolRouterIssues } from '@/lib/labs/tool-router/issues'
import {
  type ToolRouterSpec,
  ToolRouterSpecSchema,
} from '@/lib/labs/tool-router/schema'
import { labSample } from '@/lib/testing/lab-sample'

const library = labSample('tool-router', 'describing-tools')
const newspaper = labSample('tool-router', 'sharing-out-tools')

/** The settings with one message changed. */
const withMessage = (
  id: string,
  change: (
    message: ToolRouterSpec['messages'][number],
  ) => ToolRouterSpec['messages'][number],
): ToolRouterSpec => ({
  ...library,
  messages: library.messages.map((message) =>
    message.id === id ? change(message) : message,
  ),
})

describe('toolRouterIssues', () => {
  it.each([library, newspaper])('finds nothing wrong in a lesson', (spec) => {
    expect(toolRouterIssues(spec)).toEqual([])
  })

  it('reports a challenge that cannot be met', () => {
    const spec = withMessage('fine', (message) => ({
      ...message,
      routes: message.routes.map((route) => ({ ...route, fate: 'wrong' })),
    }))
    expect(toolRouterIssues(spec)).toContain(
      'Some setting sends every message to its place',
    )
  })

  it('reports a route to a tool that is not there', () => {
    const spec = withMessage('room', (message) => ({
      ...message,
      routes: message.routes.map((route) => ({ ...route, to: 'desk' })),
    }))
    expect(toolRouterIssues(spec)).toContain(
      'A message never goes to a tool that is not there',
    )
  })

  it('reports a change that moves nothing and does not say why', () => {
    const spec = {
      ...library,
      controls: library.controls.map(({ id, label }) => ({ id, label })),
    }
    expect(toolRouterIssues(spec)).toEqual([
      'A control that can move nothing says why in `idle`, and only that one',
    ])
  })
})

describe('the settings', () => {
  const reject = (spec: unknown) =>
    ToolRouterSpecSchema.safeParse(spec).error?.issues.map(
      ({ message }) => message,
    ) ?? []

  it('rejects a rule about a control that does not exist', () => {
    expect(reject({ ...library, noTool: { speed: ['on'] } })).toContain(
      'A rule names a control or a state that does not exist',
    )
  })

  it('rejects a message with no last word', () => {
    const spec = withMessage('room', (message) => ({
      ...message,
      routes: [...message.routes].reverse(),
    }))
    expect(reject(spec)).toContain(
      'The last route of each message always holds',
    )
  })

  it('rejects two tools with one letter at once', () => {
    const tools = library.tools.map((tool) =>
      tool.id === 'loans' ? { ...tool, letter: 'A' } : tool,
    )
    expect(reject({ ...library, tools })).toContain(
      'Two tools there at once have different letters',
    )
  })
})
