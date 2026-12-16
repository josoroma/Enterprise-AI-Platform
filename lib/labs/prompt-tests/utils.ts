import { OFF } from '@/lib/labs/constants'
import { MAX_RUNS, MAX_VERSIONS } from '@/lib/labs/prompt-tests/constants'
import type {
  Change,
  Mark,
  PromptCase,
  PromptChange,
  Result,
  Run,
  TestsState,
} from '@/lib/labs/prompt-tests/types'
import { type Choices, holds } from '@/lib/labs/rules'
import type { PromptTestsSpec } from '@/lib/labs/schema'
import type { When } from '@/lib/labs/settings'

type Rules = Pick<PromptTestsSpec, 'cases' | 'readable' | 'versions'>

/** A case passes when any of its rules holds. */
export const passes = (
  { passesWhen }: { passesWhen: readonly When[] },
  choices: Choices,
): boolean => passesWhen.some((when) => holds(when, choices))

/** What the reader adds to the prompt, in tokens, with the part always there. */
export const promptSize = (
  base: number,
  changes: readonly PromptChange[],
  choices: Choices,
): number =>
  changes.reduce(
    (sum, { id, options }) =>
      sum + (options.find((option) => option.id === choices[id])?.tokens ?? 0),
    base,
  )

/** The longest prompt the reader can write. */
export const longestPrompt = ({ base, changes }: PromptTestsSpec): number =>
  changes.reduce(
    (sum, { options }) =>
      sum + Math.max(...options.map(({ tokens }) => tokens)),
    base.tokens,
  )

/** A right answer that the next program cannot read is no use to it. */
export const markOf = (
  item: PromptCase,
  readable: PromptTestsSpec['readable'],
  choices: Choices,
): Result => {
  if (!passes(item, choices)) return 'fail'
  return readable && !holds(readable.when, choices) ? 'unreadable' : 'pass'
}

export const judge = ({ cases, readable }: Rules, choices: Choices): Result[] =>
  cases.map((item) => markOf(item, readable, choices))

export const countPassing = (marks: readonly Mark[]): number =>
  marks.filter((mark) => mark === 'pass').length

/** What the challenge asks of a prompt. */
export const isGood = (spec: Rules, choices: Choices): boolean =>
  judge(spec, choices).every((mark) => mark === 'pass') &&
  (!spec.versions || holds(spec.versions.wanted.when, choices))

/** The prompt with nothing added, which every list of choices completes. */
export const nothingAdded = (changes: readonly PromptChange[]): Choices =>
  Object.fromEntries(changes.map(({ id }) => [id, OFF]))

export const isSame = (one: Choices, other: Choices): boolean =>
  Object.keys({ ...one, ...other }).every((id) => one[id] === other[id])

/** The published versions have run already, and the draft copies the last. */
export const startTests = ({
  changes,
  versions,
}: PromptTestsSpec): TestsState => {
  const none = nothingAdded(changes)
  const published = (versions?.published ?? []).map(
    ({ choices }, index): Run => ({
      id: index + 1,
      choices: { ...none, ...choices },
      version: index + 1,
    }),
  )
  const latest = published.at(-1) ?? { id: 1, choices: none, version: null }
  return {
    draft: latest.choices,
    past: published.slice(0, -1),
    latest,
    live: latest.version,
    newestLive: latest.version,
    did: 'start',
    open: null,
    met: false,
  }
}

/** The draft changed after its cases ran. */
export const isWaiting = ({ draft, latest }: TestsState): boolean =>
  !isSame(draft, latest.choices)

export const publishedRuns = ({ past, latest }: TestsState): Run[] =>
  [...past, latest].filter(({ version }) => version !== null)

export const versionLike = (
  state: TestsState,
  choices: Choices,
): number | null =>
  publishedRuns(state).find((run) => isSame(run.choices, choices))?.version ??
  null

export const liveRun = (state: TestsState): Run | undefined =>
  publishedRuns(state).find(({ version }) => version === state.live)

export const nextVersion = (state: TestsState): number =>
  publishedRuns(state).length + 1

/** Nobody publishes what has not run, or the same version twice. */
export const canPublish = (state: TestsState): boolean =>
  !isWaiting(state) &&
  versionLike(state, state.draft) === null &&
  nextVersion(state) <= MAX_VERSIONS

/** With versions, what counts is the one the application uses. */
const checkGoal = (spec: PromptTestsSpec, state: TestsState): TestsState => {
  const shown = spec.versions ? liveRun(state) : state.latest
  return {
    ...state,
    met: state.met || (shown !== undefined && isGood(spec, shown.choices)),
  }
}

export const changeDraft = (
  state: TestsState,
  id: string,
  option: string,
): TestsState => ({
  ...state,
  draft: { ...state.draft, [id]: option },
  did: 'edit',
})

/** Versions stay. Of the other runs, the oldest goes when there are too many. */
const keepRuns = (runs: readonly Run[]): Run[] => {
  const extra =
    runs.filter(({ version }) => version === null).length + 1 - MAX_RUNS
  const oldest = extra > 0 ? runs.find(({ version }) => version === null) : null
  return runs.filter((run) => run !== oldest)
}

export const runCases = (
  spec: PromptTestsSpec,
  state: TestsState,
): TestsState =>
  isWaiting(state)
    ? checkGoal(spec, {
        ...state,
        past: keepRuns([...state.past, state.latest]),
        latest: {
          id: state.latest.id + 1,
          choices: state.draft,
          version: null,
        },
        did: 'run',
      })
    : state

/** The version is a copy: the draft stays where it was. */
export const publishDraft = (state: TestsState): TestsState =>
  canPublish(state)
    ? {
        ...state,
        latest: { ...state.latest, version: nextVersion(state) },
        did: 'publish',
      }
    : state

export const goToVersion = (
  spec: PromptTestsSpec,
  state: TestsState,
  version: number,
): TestsState =>
  version === state.live
    ? state
    : checkGoal(spec, {
        ...state,
        live: version,
        newestLive: Math.max(version, state.newestLive ?? 0),
        did: 'live',
      })

/** One case at a time, so the drawing stays short on a phone. */
export const toggleCase = (state: TestsState, id: string): TestsState => ({
  ...state,
  open: state.open === id ? null : id,
})

export const changeOf = (
  before: Mark | undefined,
  after: Mark,
): Change | null => {
  if (before === undefined || before === 'waiting' || after === 'waiting')
    return null
  if (before !== 'pass' && after === 'pass') return 'fixed'
  return before === 'pass' && after !== 'pass' ? 'broken' : null
}

/** The run the latest one is compared with. */
export const runBefore = ({ past }: TestsState): Run | undefined => past.at(-1)
