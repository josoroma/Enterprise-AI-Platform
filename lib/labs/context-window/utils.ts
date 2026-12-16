import { HISTORIES, NOTHING_ON } from '@/lib/labs/context-window/constants'
import type { ContextWindowSpec } from '@/lib/labs/context-window/schema'
import type {
  Block,
  Choices,
  ControlId,
  Fact,
  Fate,
  Request,
  WindowState,
} from '@/lib/labs/context-window/types'

/** What the reader can change, in the order a lab shows it. */
export const listControls = (spec: ContextWindowSpec): ControlId[] =>
  (['trim', 'apart', 'brief', 'keep', 'compact', 'history'] as const).filter(
    (id) => spec[id] !== undefined,
  )

/** Every way to set the controls of these settings. */
export const everyChoice = (spec: ContextWindowSpec): Choices[] =>
  listControls(spec).reduce<Choices[]>(
    (rows, id) =>
      rows.flatMap((row) =>
        id === 'history'
          ? HISTORIES.map((history) => ({ ...row, history }))
          : [row, { ...row, [id]: true }],
      ),
    [NOTHING_ON],
  )

export const listFacts = ({ turns }: ContextWindowSpec): Fact[] =>
  turns.flatMap(({ fact }, turn) => (fact ? [{ ...fact, turn }] : []))

/** The facts the block or the notes file holds by a turn. */
export const keptFacts = (
  spec: ContextWindowSpec,
  choices: Choices,
  turn: number,
): Fact[] =>
  choices.keep
    ? listFacts(spec).filter((fact) => !fact.isGist && fact.turn <= turn)
    : []

/** The turn that can be done in another window, from 0, or -1. */
export const apartTurn = ({ apart, turns }: ContextWindowSpec): number =>
  turns.findIndex(({ id }) => id === apart?.turn)

/** What the tools of one turn leave in the conversation. */
const resultOf = (
  spec: ContextWindowSpec,
  choices: Choices,
  turn: number,
): number => {
  const result = spec.turns[turn]?.result
  if (!result) return 0
  if (choices.apart && spec.apart && turn === apartTurn(spec))
    return spec.apart.returns
  return choices.trim ? (result.trimmed ?? result.tokens) : result.tokens
}

export const sumTokens = (blocks: readonly Block[]): number =>
  blocks.reduce((total, { tokens }) => total + tokens, 0)

/** What goes in a request when the turns before `folded` are not whole. */
const buildBlocks = (
  spec: ContextWindowSpec,
  choices: Choices,
  turn: number,
  folded: number,
): Block[] => {
  const kept = keptFacts(spec, choices, turn).length
  const keep: Block = {
    id: 'kept',
    kind: 'kept',
    tokens: kept * (spec.keep?.tokens ?? 0),
    turn: null,
  }
  const isAlways = spec.keep?.sent === 'always'
  const blocks: Block[] = [
    {
      id: 'instructions',
      kind: 'instructions',
      tokens: spec.instructions,
      turn: null,
    },
    { id: 'tools', kind: 'tools', tokens: spec.tools, turn: null },
    ...(isAlways ? [keep] : []),
    {
      id: 'summary',
      kind: 'summary',
      tokens: folded > 0 && choices.history !== 'sliding' ? spec.summary : 0,
      turn: null,
    },
    ...(!isAlways && folded > 0 ? [keep] : []),
    ...spec.turns.slice(folded, turn + 1).flatMap((item, index): Block[] => [
      {
        id: `messages-${item.id}`,
        kind: 'messages',
        tokens: item.messages,
        turn: folded + index,
      },
      {
        id: `result-${item.id}`,
        kind: 'result',
        tokens: resultOf(spec, choices, folded + index),
        turn: folded + index,
      },
    ]),
  ]
  return blocks.filter(({ tokens }) => tokens > 0)
}

/**
 * What Claude receives in each turn. Every request carries everything before it
 * again, so each one starts as the last one ended, unless something is folded.
 */
export const runRequests = (
  spec: ContextWindowSpec,
  choices: Choices,
): Request[] => {
  const requests: Request[] = []
  for (const [turn, { id }] of spec.turns.entries()) {
    const isCompacted = choices.compact && spec.compact?.turn === id
    const rolled =
      spec.history && choices.history !== 'all'
        ? Math.max(0, turn + 1 - spec.history.whole)
        : 0
    const last = requests.at(-1)?.folded ?? 0
    const folded = isCompacted ? turn : Math.max(last, rolled)
    const blocks = buildBlocks(spec, choices, turn, folded)
    const total = sumTokens(blocks)
    const isFull = total > spec.capacity
    if (isFull && spec.whenFull === 'compact') {
      const compacted = buildBlocks(spec, choices, turn, turn)
      requests.push({
        blocks: compacted,
        total: sumTokens(compacted),
        folded: turn,
        event: 'auto',
        before: total,
      })
      continue
    }
    requests.push({
      blocks,
      total,
      folded,
      event: isFull ? 'over' : isCompacted ? 'compact' : null,
      before: isCompacted
        ? sumTokens(buildBlocks(spec, choices, turn, last))
        : total,
    })
  }
  return requests
}

/** What the separate window holds, when one does part of the job. */
export const apartBlocks = (
  spec: ContextWindowSpec,
  choices: Choices,
): Block[] => {
  const { apart, brief } = spec
  const turn = apartTurn(spec)
  if (!apart || !choices.apart) return []
  return [
    { id: 'own', kind: 'instructions', tokens: apart.own, turn: null },
    ...(brief && choices.brief
      ? [
          {
            id: 'brief',
            kind: 'messages' as const,
            tokens: brief.tokens,
            turn: null,
          },
        ]
      : []),
    {
      id: 'reading',
      kind: 'result',
      tokens: spec.turns[turn]?.result?.tokens ?? 0,
      turn,
    },
  ]
}

/** The turn in which a fact has done its job: the skill used it, or did not. */
export const usedAt = (spec: ContextWindowSpec, fact: Fact): number | null =>
  spec.brief?.fact === fact.id ? apartTurn(spec) : null

/** Where Claude has a fact in one turn, if it has it anywhere. */
export const fateAt = (
  spec: ContextWindowSpec,
  choices: Choices,
  requests: readonly Request[],
  fact: Fact,
  turn: number,
): Fate => {
  if (turn < fact.turn) return 'pending'
  const used = usedAt(spec, fact)
  if (used !== null && turn >= used) {
    if (choices.apart) return choices.brief ? 'exact' : 'lost'
    return fateOf(spec, choices, requests[used], fact)
  }
  return fateOf(spec, choices, requests[turn], fact)
}

const fateOf = (
  spec: ContextWindowSpec,
  choices: Choices,
  request: Request | undefined,
  fact: Fact,
): Fate => {
  if (!request) return 'pending'
  if (request.event === 'over') return 'unsent'
  if (fact.turn >= request.folded) return 'exact'
  if (choices.keep && spec.keep && !fact.isGist) return 'exact'
  return choices.history === 'sliding' ? 'lost' : 'vague'
}

/** Claude knows as much of it as the job needs. */
export const isEnough = (fact: Fact, fate: Fate): boolean =>
  fate === 'exact' || (fate === 'vague' && fact.isGist === true)

/** A request that nobody chose to lose, or that never reached Claude. */
export const firstTrouble = (requests: readonly Request[]): number =>
  requests.findIndex(({ event }) => event === 'over' || event === 'auto')

/** In the last turn Claude knows every fact, and no request was too long. */
export const meetsGoal = (
  spec: ContextWindowSpec,
  choices: Choices,
  turn: number,
): boolean => {
  const last = spec.turns.length - 1
  const requests = runRequests(spec, choices)
  return (
    turn === last &&
    firstTrouble(requests) < 0 &&
    listFacts(spec).every((fact) =>
      isEnough(fact, fateAt(spec, choices, requests, fact, last)),
    )
  )
}

export const startWindow = (): WindowState => ({
  turn: 0,
  choices: NOTHING_ON,
  changed: null,
  isMet: false,
  hasMoved: false,
})

const settle = (spec: ContextWindowSpec, state: WindowState): WindowState => ({
  ...state,
  isMet: state.isMet || meetsGoal(spec, state.choices, state.turn),
  hasMoved: true,
})

export const goToTurn = (
  spec: ContextWindowSpec,
  state: WindowState,
  turn: number,
): WindowState => settle(spec, { ...state, turn, changed: null })

export const choose = <Id extends ControlId>(
  spec: ContextWindowSpec,
  state: WindowState,
  control: Id,
  value: Choices[Id],
): WindowState =>
  settle(spec, {
    ...state,
    choices: { ...state.choices, [control]: value },
    changed: { control, before: state.choices },
  })
