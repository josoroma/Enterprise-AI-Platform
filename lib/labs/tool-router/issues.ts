import { unmet } from '@/lib/labs/rules'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'
import {
  compareRoutes,
  everyChoice,
  isSolved,
  routesNow,
  startChoices,
  statesOf,
  targetsNow,
} from '@/lib/labs/tool-router/utils'

export const toolRouterIssues = (spec: ToolRouterSpec): string[] => {
  const { controls, messages } = spec
  const all = everyChoice(spec)
  const start = startChoices(spec)
  /** What moving one control does, from every place the lab can be in. */
  const turns = controls.map((control) => ({
    control,
    results: all.flatMap((before) =>
      statesOf(control)
        .filter((state) => state !== before[control.id])
        .map((state) =>
          compareRoutes(spec, before, { ...before, [control.id]: state }),
        ),
    ),
  }))
  const isIdle = (moves: readonly string[]) =>
    moves.every((move) => move === 'same')
  return unmet([
    [!isSolved(spec, start), 'The lab does not open with everything in place'],
    [
      all.some((choices) => isSolved(spec, choices)),
      'Some setting sends every message to its place',
    ],
    [
      controls.every((control) =>
        statesOf(control).every(
          (state) => !isSolved(spec, { ...start, [control.id]: state }),
        ),
      ),
      'One change alone does not meet the challenge',
    ],
    [
      all.every((choices) => {
        const targets = targetsNow(spec, choices)
        return routesNow(spec, choices).every(
          ({ to, also }) =>
            targets.includes(to) &&
            (also === undefined || targets.includes(also)),
        )
      }),
      'A message never goes to a tool that is not there',
    ],
    [
      messages.every(({ routes }) =>
        routes.every((route) =>
          all.some((choices) =>
            routesNow(spec, choices).some((now) => now === route),
          ),
        ),
      ),
      'Every route is used by some setting',
    ],
    [
      turns.every(({ results }) => results.some((moves) => !isIdle(moves))),
      'Every control moves some message',
    ],
    [
      turns.every(
        ({ control, results }) =>
          results.some(isIdle) === (control.idle !== undefined),
      ),
      'A control that can move nothing says why in `idle`, and only that one',
    ],
  ])
}
