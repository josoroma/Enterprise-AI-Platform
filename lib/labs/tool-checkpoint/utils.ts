import { seeded, seededShuffle } from '@/lib/random/utils'
import { BATCH, MAX_COLUMNS } from '@/lib/labs/tool-checkpoint/constants'
import type { ToolCheckpointSpec } from '@/lib/labs/tool-checkpoint/schema'
import type {
  CheckpointState,
  Draw,
  End,
  Fate,
  Message,
  Place,
  Rule,
  RuleState,
  Setup,
  Tally,
  Try,
} from '@/lib/labs/tool-checkpoint/types'

/**
 * One batch of conversations. A batch is the same wherever the rule stands, so
 * two places are compared on the same conversations.
 */
export const drawBatch = (rule: Rule, run: number): Draw[] => {
  const seed = `${rule.id}-${run}`
  const next = seeded(seed)
  const formats = seededShuffle(
    Array.from({ length: BATCH }, (_, index) => index % 3),
    seed,
  )
  return formats.map((format) => {
    const [concern, luck, guess] = [next(), next(), next()]
    return {
      isConcerned: rule.kind === 'clean' || concern < rule.concerns,
      format,
      luck,
      guesses: rule.kind === 'guard' && guess < rule.guesses,
    }
  })
}

/** What becomes of a conversation. Only a check in code is sure of its part. */
export const followDraw = (
  rule: Rule,
  { place, message }: Setup,
  draw: Draw,
): Fate => {
  const shares =
    rule.kind === 'guard' ? rule.follows : rule.formats[draw.format]?.follows
  const share = shares?.[place === 'prompt' ? 'prompt' : 'none'] ?? 1
  const follows = !draw.isConcerned || draw.luck < share
  const isBlocked = rule.kind === 'guard' && place === 'before' && !follows
  const isSaved = isBlocked
    ? message === 'clear' || draw.guesses
    : rule.kind === 'clean' && place === 'after'
  const end: End = follows || isSaved ? 'done' : isBlocked ? 'stuck' : 'harm'
  return { ...draw, follows, isBlocked, end }
}

export const followBatch = (rule: Rule, setup: Setup, run: number): Fate[] =>
  drawBatch(rule, run).map((draw) => followDraw(rule, setup, draw))

export const tally = (fates: readonly Fate[]): Tally => {
  const count = (end: End) => fates.filter((fate) => fate.end === end).length
  return {
    done: count('done'),
    harm: count('harm'),
    stuck: count('stuck'),
    blocked: fates.filter(({ isBlocked }) => isBlocked).length,
  }
}

/** Where a rule holds every time: a call before it runs, a result after. */
export const placeFor = (rule: Rule): Place =>
  rule.kind === 'guard' ? 'before' : 'after'

/** It depends on where the rule stands, not on a batch that went well. */
export const isRight = (rule: Rule, { place, message }: Setup): boolean =>
  place === placeFor(rule) && (rule.kind === 'clean' || message === 'clear')

const START: RuleState = {
  place: 'none',
  message: 'bare',
  run: 0,
  tries: [{ place: 'none', run: 0 }],
  isSolved: false,
}

/** It opens on what happens without a rule. */
export const startCheckpoint = ({
  rules,
}: ToolCheckpointSpec): CheckpointState => ({
  rule: rules[0]?.id ?? '',
  rules: Object.fromEntries(rules.map(({ id }) => [id, START])),
})

export const currentRule = (
  { rules }: ToolCheckpointSpec,
  { rule }: CheckpointState,
): Rule | undefined => rules.find(({ id }) => id === rule)

export const stateOf = (state: CheckpointState, rule: Rule): RuleState =>
  state.rules[rule.id] ?? START

export const openRule = (
  state: CheckpointState,
  rule: string,
): CheckpointState => ({ ...state, rule })

const isSame = (a: Try, b: Try) => a.place === b.place && a.run === b.run

const change = (
  state: CheckpointState,
  rule: Rule,
  changes: Partial<Pick<RuleState, 'place' | 'message' | 'run'>>,
): CheckpointState => {
  const before = stateOf(state, rule)
  const next = { ...before, ...changes }
  const made = { place: next.place, run: next.run }
  return {
    ...state,
    rules: {
      ...state.rules,
      [rule.id]: {
        ...next,
        tries: next.tries.some((item) => isSame(item, made))
          ? next.tries
          : [...next.tries, made],
        isSolved: next.isSolved || isRight(rule, next),
      },
    },
  }
}

export const placeRule = (
  state: CheckpointState,
  rule: Rule,
  place: Place,
): CheckpointState => change(state, rule, { place })

export const writeMessage = (
  state: CheckpointState,
  rule: Rule,
  message: Message,
): CheckpointState => change(state, rule, { message })

/** Another batch through the same setup. */
export const sendBatch = (
  state: CheckpointState,
  rule: Rule,
): CheckpointState => change(state, rule, { run: stateOf(state, rule).run + 1 })

export const isSolved = (
  { rules }: ToolCheckpointSpec,
  state: CheckpointState,
): boolean => rules.every((rule) => stateOf(state, rule).isSolved)

/** How many conversations went wrong in a batch, by where the rule stood. */
export const countHarm = (rule: Rule, { place, run }: Try): number =>
  tally(followBatch(rule, { place, message: 'bare' }, run)).harm

/** The last batches, oldest first: the columns of the record. */
export const listRuns = (run: number): number[] =>
  Array.from(
    { length: Math.min(run + 1, MAX_COLUMNS) },
    (_, index) => Math.max(0, run + 1 - MAX_COLUMNS) + index,
  )
