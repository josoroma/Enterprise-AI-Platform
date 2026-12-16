import { formatList } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  COST_TEXT,
  SESSION_TREE_TEXT,
  WAY_TEXT,
} from '@/lib/labs/session-tree/constants'
import type { SessionTreeSpec } from '@/lib/labs/session-tree/schema'
import type {
  Answer,
  ChoiceView,
  CommandView,
  PageView,
  RowView,
  Situation,
  TreeState,
  TreeView,
  VerdictView,
  Way,
} from '@/lib/labs/session-tree/types'
import {
  costOf,
  currentAnswer,
  currentCase,
  endOf,
  isFinished,
} from '@/lib/labs/session-tree/utils'

const say = (
  key: keyof typeof SESSION_TREE_TEXT,
  locale: Locale,
  values: Record<string, string | number> = {},
) => fillText(SESSION_TREE_TEXT[key][locale], values)

const WAYS: readonly Way[] = ['resume', 'fork', 'fresh']

/** The names are code, so only the first two of a long list are written out. */
const listFiles = (files: readonly string[], locale: Locale): string =>
  formatList(
    files.length > 3
      ? [...files.slice(0, 2), say('more', locale, { count: files.length - 2 })]
      : files,
    locale,
  )

type Known = 'before' | 'now' | 'old' | 'told' | 'fresh'

/** The files as they are on disk, or as a session knows them. */
const viewPages = (
  { files }: SessionTreeSpec,
  { changed }: Situation,
  known: Known,
): PageView[] =>
  files.map((id) => {
    const hasChanged = changed.includes(id)
    return {
      id,
      isNew: hasChanged && known !== 'before' && known !== 'old',
      isOld: hasChanged && known === 'old',
      isRead: known === 'fresh' || (hasChanged && known === 'told'),
      hasOld: hasChanged && known === 'told',
    }
  })

const viewPast = (
  spec: SessionTreeSpec,
  item: Situation,
  locale: Locale,
): RowView[] => {
  const original: RowView = {
    id: 'original',
    link: 'start',
    name: spec.session,
    label: say('last', locale),
    note: say('readAll', locale, { total: spec.files.length }),
    letters: item.isForked ? ['A'] : [],
    isRight: null,
    pages: viewPages(spec, item, 'before'),
  }
  if (!item.isForked) return [original]
  return [
    original,
    {
      id: 'copy',
      link: 'branch',
      name: '',
      label: say('copy', locale),
      note: say('wrote', locale, { count: item.changed.length }),
      letters: ['B'],
      isRight: null,
      pages: viewPages(spec, item, 'now'),
    },
  ]
}

/** The sessions that go on from today with an answer. */
const viewNext = (
  spec: SessionTreeSpec,
  item: Situation,
  answer: Answer | null,
  locale: Locale,
): RowView[] => {
  const count = item.changed.length
  const total = spec.files.length
  const letters = item.isForked ? ['A'] : []
  if (!answer)
    return [
      {
        id: 'open',
        link: 'open',
        name: '',
        label: say('open', locale),
        note: '',
        letters: ['?'],
        isRight: null,
        pages: [],
      },
    ]
  const isRight = costOf(spec, item, answer) === null
  const kept = {
    note: count > 0 ? say('old', locale, { count }) : say('kept', locale),
    pages: viewPages(spec, item, 'old'),
  }
  const original = {
    id: 'resume',
    link: 'trunk',
    name: spec.session,
    label: say('today', locale),
    letters,
    isRight,
    ...kept,
  } satisfies RowView
  if (answer.way === 'resume')
    return [
      item.compares
        ? { ...original, letters: ['A', 'B'], note: say('together', locale) }
        : answer.isTold
          ? {
              ...original,
              note: say('again', locale, { count }),
              pages: viewPages(spec, item, 'told'),
            }
          : original,
    ]
  if (answer.way === 'fork') {
    const copy: RowView = {
      ...original,
      id: 'fork',
      link: 'branch',
      name: '',
      label: say('copy', locale),
    }
    return item.compares
      ? [
          { ...original, letters: ['A'], note: say('blindToB', locale) },
          { ...copy, letters: ['B'], note: say('blindToA', locale) },
        ]
      : [{ ...original, isRight: null, note: say('untouched', locale) }, copy]
  }
  const fresh = (number: number, idea: string[]): RowView => ({
    ...original,
    id: `fresh-${number}`,
    link: 'summary',
    name: `${spec.session}-${number}`,
    label: say('withSummary', locale),
    note: say('all', locale, { total }),
    letters: idea,
    pages: viewPages(spec, item, 'fresh'),
  })
  return item.compares
    ? [fresh(2, ['A']), fresh(3, ['B'])]
    : [fresh(2, letters)]
}

export const viewTree = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): TreeView => {
  const item = currentCase(spec, state)
  const answer = currentAnswer(state)
  const total = spec.files.length
  const count = item.changed.length
  const next = viewNext(spec, item, answer, locale)
  const note =
    count > 0
      ? say('diskChanged', locale, { count, total })
      : say('diskSame', locale)
  return {
    past: viewPast(spec, item, locale),
    disk: {
      label: say('disk', locale),
      note,
      pages: viewPages(spec, item, 'now'),
    },
    next,
    description: say('drawing', locale, {
      session: spec.session,
      total,
      disk: note,
      next: answer
        ? next
            .map((row) =>
              say('row', locale, {
                name: [row.name, row.label].filter(Boolean).join(' '),
                note: row.note,
              }),
            )
            .join(' ')
        : say('drawingOpen', locale),
    }),
  }
}

export const viewChoices = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): ChoiceView[] => {
  const answer = currentAnswer(state)
  return WAYS.map((way) => {
    const isChosen = answer?.way === way
    return {
      way,
      label: WAY_TEXT[way][locale],
      isChosen,
      isRight: isChosen
        ? costOf(spec, currentCase(spec, state), answer) === null
        : null,
    }
  })
}

/** What to write in the terminal for the answer, with real options. */
export const viewCommand = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): CommandView => {
  const { changed, compares } = currentCase(spec, state)
  const answer = currentAnswer(state)
  const label = say('command', locale)
  const back = `claude --resume ${spec.session}`
  if (!answer) return { label, commands: ['claude …'], message: null }
  if (answer.way === 'fork')
    return { label, commands: [`${back} --fork-session`], message: null }
  if (answer.way === 'fresh')
    return {
      label,
      commands: (compares ? [2, 3] : [2]).map(
        (number) => `claude -n ${spec.session}-${number}`,
      ),
      message: spec.summary[locale],
    }
  return {
    label,
    commands: [back],
    message: answer.isTold
      ? say('told', locale, { files: listFiles(changed, locale) })
      : null,
  }
}

export const viewVerdict = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): VerdictView | null => {
  const item = currentCase(spec, state)
  const answer = currentAnswer(state)
  if (!answer) return null
  const cost = costOf(spec, item, answer)
  const { gets, why } = endOf(item, answer)
  return {
    isRight: cost === null,
    verdict: COST_TEXT[cost ?? 'right'][locale],
    why: why[locale],
    receives: spec.receives[locale],
    gets: gets[locale],
  }
}

/** What the drawing shows, in words. */
export const readTree = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): string => {
  const { changed, compares } = currentCase(spec, state)
  const answer = currentAnswer(state)
  const count = changed.length
  const total = spec.files.length
  const key = !answer
    ? count > 0
      ? 'startChanged'
      : 'startSame'
    : answer.way === 'fork'
      ? count > 0
        ? 'forkOld'
        : 'forkSame'
      : answer.way === 'fresh'
        ? compares
          ? 'freshBoth'
          : 'fresh'
        : compares
          ? 'resumeBoth'
          : count === 0
            ? 'resumeSame'
            : answer.isTold
              ? 'resumeTold'
              : 'resumeOld'
  return say(key, locale, {
    count,
    total,
    rest: total - count,
    twice: total * 2,
  })
}

/** The answer and what came of it in one line, for a reader who hears it. */
export const tellVerdict = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
): string | null => {
  const answer = currentAnswer(state)
  const view = viewVerdict(spec, state, locale)
  if (!answer || !view) return null
  return say('story', locale, {
    way: WAY_TEXT[answer.way][locale],
    verdict: view.verdict,
    why: view.why,
    receives: view.receives,
    gets: view.gets,
  })
}

export const viewGoal = (
  spec: SessionTreeSpec,
  state: TreeState,
  locale: Locale,
) => {
  const reached = isFinished(spec, state)
  return {
    reached,
    text: reached
      ? spec.finding[locale]
      : say('goal', locale, {
          total: spec.cases.length,
          done: state.solved.length,
        }),
  }
}
