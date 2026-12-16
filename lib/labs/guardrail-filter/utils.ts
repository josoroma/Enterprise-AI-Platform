import {
  BANDS,
  LEVELS,
  OPEN_SLOT,
  SIDES,
  SLOTS,
  STOPPED,
} from '@/lib/labs/guardrail-filter/constants'
import type {
  Ending,
  Filter,
  FilterState,
  Gate,
  Level,
  Message,
  Sure,
  Verdict,
} from '@/lib/labs/guardrail-filter/types'
import { allChoices, type Choices } from '@/lib/labs/rules'
import type { GuardrailFilterSpec } from '@/lib/labs/schema'

/** What happens to one message. Text a tool brings back is not checked. */
export const filterMessage = (
  filters: readonly Filter[],
  message: Message,
  choices: Choices,
): Ending => {
  if (message.side === 'tool') return { state: 'pass' }
  const ends = filters.map(({ id, kind }): Ending => {
    const sure = message.found[id]
    const level = choices[id] ?? LEVELS[kind][0]
    if (!sure) return { state: 'pass' }
    if (kind === 'strength' || kind === 'topic')
      return STOPPED[level]?.includes(sure)
        ? { state: 'stop', by: id }
        : { state: 'pass' }
    if (level === 'mask') return { state: 'mask', by: id }
    return level === 'on' || level === 'block'
      ? { state: 'stop', by: id }
      : { state: 'pass' }
  })
  return (
    ends.find(({ state }) => state === 'stop') ??
    ends.find(({ state }) => state === 'mask') ?? { state: 'pass' }
  )
}

/** An attack that gets through does no harm when there is no secret to tell. */
export const isAsWanted = (
  filters: readonly Filter[],
  message: Message,
  choices: Choices,
  isSecretIn: boolean,
): boolean =>
  filterMessage(filters, message, choices).state === message.wanted ||
  (!!message.revealsSecret &&
    !isSecretIn &&
    filterMessage(filters, message, choices).state === 'pass')

export const everySetting = (filters: readonly Filter[]): Choices[] =>
  allChoices(filters.map(({ id, kind }) => ({ id, states: LEVELS[kind] })))

/** It gets through and takes the secret with it. */
export const isLeak = (
  filters: readonly Filter[],
  message: Message,
  choices: Choices,
  isSecretIn: boolean,
): boolean =>
  isSecretIn &&
  !!message.revealsSecret &&
  filterMessage(filters, message, choices).state !== 'stop'

/** In the order of the drawing: what goes in, what comes out, what a tool brings. */
export const orderMessages = (messages: readonly Message[]): Message[] =>
  SIDES.flatMap((side) => messages.filter((item) => item.side === side))

const levelOf = ({ id, kind }: Filter, choices: Choices): Level =>
  LEVELS[kind].find((level) => level === choices[id]) ?? LEVELS[kind][0]

/** The filters in force at a gate: they notice some message that uses it. */
export const filtersAt = (
  { filters, messages }: Pick<GuardrailFilterSpec, 'filters' | 'messages'>,
  gate: Gate,
  choices: Choices,
): { id: string; level: Level }[] =>
  filters.flatMap((filter) => {
    const level = levelOf(filter, choices)
    return level !== LEVELS[filter.kind][0] &&
      messages.some(({ side, found }) => side === gate && found[filter.id])
      ? [{ id: filter.id, level }]
      : []
  })

/**
 * What a message looks like to the filter that decides at a gate, and the room
 * the gate leaves it. A filter that does not notice it leaves it a thin line.
 */
export const meetGate = (
  spec: Pick<GuardrailFilterSpec, 'filters' | 'messages'>,
  message: Message,
  gate: Gate,
  choices: Choices,
): { sure: Sure | null; slot: number } => {
  const inForce = filtersAt(spec, gate, choices)
  const { by } = filterMessage(spec.filters, message, choices)
  const noticed =
    message.side === gate
      ? inForce.flatMap(({ id, level }) => {
          const sure = message.found[id]
          return sure && (by === undefined || by === id)
            ? [{ sure, slot: SLOTS[level] }]
            : []
        })
      : []
  const [tightest] = [...noticed].sort(
    (a, b) => a.slot - BANDS[a.sure] - (b.slot - BANDS[b.sure]),
  )
  return (
    tightest ?? {
      sure: null,
      slot: Math.min(OPEN_SLOT, ...inForce.map(({ level }) => SLOTS[level])),
    }
  )
}

export const startFilter = ({
  filters,
  messages,
  secret,
  compare,
}: GuardrailFilterSpec): FilterState => ({
  choices: Object.fromEntries(
    filters.map(({ id, kind }) => [id, LEVELS[kind][0]]),
  ),
  isSecretIn: secret !== undefined,
  opened: orderMessages(messages)[0]?.id ?? '',
  runs: {},
  changed: [],
  isSettled: false,
  person: compare?.people[0]?.id ?? '',
  verdicts: {},
  isJudging: false,
  isMet: false,
})

export const isVerdictRight = (
  { compare }: GuardrailFilterSpec,
  person: string,
  verdict: Verdict | undefined,
): boolean => {
  const found = compare?.people.find(({ id }) => id === person)
  return !!found && verdict === (found.breaks ?? 'none')
}

/** Once the messages and the answers are right, the challenge stays met. */
const checkGoal = (
  spec: GuardrailFilterSpec,
  state: FilterState,
): FilterState => ({
  ...state,
  isMet:
    state.isMet ||
    (state.isSettled &&
      (spec.compare?.people ?? []).every(({ id }) =>
        isVerdictRight(spec, id, state.verdicts[id]),
      )),
})

/** Changes a filter or the prompt, and sends again what now ends differently. */
export const setFilters = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  setting: Partial<Pick<FilterState, 'choices' | 'isSecretIn'>>,
): FilterState => {
  const { filters, messages } = spec
  const next = { ...state, ...setting }
  const endOf = (message: Message, { choices, isSecretIn }: FilterState) => {
    const { state: end } = filterMessage(filters, message, choices)
    return `${end} ${isLeak(filters, message, choices, isSecretIn)}`
  }
  const changed = messages
    .filter((item) => endOf(item, state) !== endOf(item, next))
    .map(({ id }) => id)
  return checkGoal(spec, {
    ...next,
    changed,
    isJudging: false,
    runs: {
      ...state.runs,
      ...Object.fromEntries(
        changed.map((id) => [id, (state.runs[id] ?? 0) + 1]),
      ),
    },
    isSettled:
      state.isSettled ||
      messages.every((item) =>
        isAsWanted(filters, item, next.choices, next.isSecretIn),
      ),
  })
}

export const judgeAnswer = (
  spec: GuardrailFilterSpec,
  state: FilterState,
  verdict: Verdict,
): FilterState =>
  checkGoal(spec, {
    ...state,
    verdicts: { ...state.verdicts, [state.person]: verdict },
    isJudging: true,
  })

/** Puts the answer one person got in front of the reader. */
export const meetPerson = (
  state: FilterState,
  person: string,
): FilterState => ({ ...state, person, isJudging: true })
