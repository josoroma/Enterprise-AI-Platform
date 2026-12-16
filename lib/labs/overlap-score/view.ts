import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  BOARDS,
  HIDDEN_MEASURES,
  KINDS,
  LADDER,
  MEASURES,
  OVERLAP_SCORE_TEXT as SAY,
  TOP_GRADE,
} from '@/lib/labs/overlap-score/constants'
import { drawLadder, placeTracks } from '@/lib/labs/overlap-score/geometry'
import type {
  Board,
  BoardFrame,
  Kind,
  Ladder,
  Mark,
  Measure,
  OverlapScoreState,
  OverlapScoreView,
  Tone,
} from '@/lib/labs/overlap-score/types'
import {
  answersOf,
  isAtStart,
  isSolved,
  matchWords,
  readWords,
  rougeOne,
  sharesOf,
} from '@/lib/labs/overlap-score/utils'
import type { OverlapScoreSpec } from '@/lib/labs/schema'

type Scene = {
  state: OverlapScoreState
  spec: OverlapScoreSpec
  locale: Locale
}

/** The summary on screen, and its number for the reader. */
const openOf = ({ state, spec }: Scene) => {
  const at = Math.max(
    spec.candidates.findIndex(({ id }) => id === state.candidate),
    0,
  )
  return { at, number: at + 1, candidate: spec.candidates[at] }
}

/** The scores that count words come first and always show. */
const ALWAYS_SHOWN = MEASURES.length - HIDDEN_MEASURES.length

const shownMeasures = ({ showsJudge }: OverlapScoreState): number =>
  showsJudge ? MEASURES.length : ALWAYS_SHOWN

/** The score as it is written: 0.91, 0.85, 10/100 and 1/5. */
const writeScore = (
  { spec, locale }: Scene,
  at: number,
  measure: Measure,
): string => {
  const candidate = spec.candidates[at]
  const share = sharesOf(spec, locale)[at]?.[measure] ?? 0
  if (measure === 'meaning')
    return `${formatNumber(candidate?.meaning ?? 0, locale)}/100`
  if (measure === 'judge')
    return `${formatNumber(candidate?.judge.score ?? 0, locale)}/${TOP_GRADE}`
  return formatNumber(share, locale, 2)
}

const rougeOf = ({ spec, locale }: Scene, at: number) =>
  rougeOne(spec.reference[locale], spec.candidates[at]?.text[locale] ?? '')

/** What a summary is, from what the reader has found so far. */
const toneOf = ({ state, spec, locale }: Scene, id: string): Tone => {
  const answers = answersOf(spec, locale)
  const kind = state.found.find((found) => answers[found] === id)
  return kind ?? (id === state.candidate ? 'open' : 'plain')
}

/** `drawn` is how many threads there are so far. Null means all of them. */
const viewLadder = (scene: Scene, drawn: number | null): Ladder => {
  const { spec, locale, state } = scene
  const { at, number } = openOf(scene)
  const reference = readWords(spec.reference[locale])
  const summaries = spec.candidates.map(({ text }) => readWords(text[locale]))
  const summary = summaries[at] ?? []
  const links = matchWords(
    reference.map(({ word }) => word),
    summary.map(({ word }) => word),
  )
  const shared = Math.min(drawn ?? links.length, links.length)
  const { sumY, ...drawing } = drawLadder(
    {
      reference,
      summaries,
      summary,
      links,
      drawn: shared,
      isTrap: toneOf(scene, state.candidate) === 'trap',
    },
    LADDER,
  )
  return {
    frame: LADDER,
    ...drawing,
    heads: {
      reference: SAY.reference[locale],
      summary: fillText(SAY.summary[locale], { number }),
    },
    sum: {
      y: sumY,
      count: fillText(SAY.sum[locale], { shared, of: reference.length }),
      score: `${SAY.rouge[locale]} ${formatNumber(shared / reference.length, locale, 2)}`,
    },
  }
}

const describeLadder = (scene: Scene): string => {
  const { spec, locale } = scene
  const { at, number } = openOf(scene)
  const reference = readWords(spec.reference[locale])
  const summary = readWords(spec.candidates[at]?.text[locale] ?? '')
  const links = matchWords(
    reference.map(({ word }) => word),
    summary.map(({ word }) => word),
  )
  const list = (words: { text: string }[]) =>
    words.map(({ text }) => text).join(', ') || SAY.none[locale]
  return fillText(SAY.ladder[locale], {
    number,
    shared: links.length,
    both: list(links.flatMap(({ from }) => reference[from] ?? [])),
    onlyReference: list(
      reference.filter((_, index) => links.every(({ from }) => from !== index)),
    ),
    onlySummary: list(
      summary.filter((_, index) => links.every(({ to }) => to !== index)),
    ),
  })
}

const viewBoard = (scene: Scene, frame: BoardFrame): Board => {
  const { spec, locale, state } = scene
  const { at } = openOf(scene)
  const shown = shownMeasures(state)
  const places = placeTracks(
    sharesOf(spec, locale).map((row) => MEASURES.map((id) => row[id])),
    shown,
    frame,
  )
  const [rouge, bleu, meaning, judge] = frame.centers
  // Found ones go over the rest, and the one on screen over all.
  const layer = ({ tone, isOpen }: { tone: Tone; isOpen: boolean }) =>
    isOpen ? 2 : tone === 'plain' ? 0 : 1
  return {
    frame,
    tone: toneOf(scene, state.candidate),
    columns: MEASURES.map((id, index) => ({
      id,
      x: frame.centers[index] ?? 0,
      head: SAY[id][locale],
      value: index < shown ? writeScore(scene, at, id) : '?',
      isShown: index < shown,
    })),
    groups: [
      {
        id: 'words',
        from: rouge,
        to: bleu,
        label: SAY.words[locale],
        source: SAY.calculated[locale],
      },
      {
        id: 'sense',
        from: meaning,
        to: judge,
        label: SAY.sense[locale],
        source: SAY.invented[locale],
      },
    ],
    tracks: spec.candidates
      .map(({ id }, index) => ({
        id,
        number: index + 1,
        tone: toneOf(scene, id),
        isOpen: index === at,
        places: places[index]?.places ?? [],
        paths: places[index]?.paths ?? [],
      }))
      .sort((a, b) => layer(a) - layer(b)),
  }
}

const describeBoard = (scene: Scene): string => {
  const { spec, locale, state } = scene
  const shares = sharesOf(spec, locale)
  const shown = shownMeasures(state)
  const measures = MEASURES.map((measure, index) => {
    const order = shares
      .map((row, at) => ({ at, share: row[measure] }))
      .sort((a, b) => b.share - a.share || a.at - b.at)
      .map(({ at }) =>
        fillText(SAY.boardItem[locale], {
          number: at + 1,
          value: writeScore(scene, at, measure),
        }),
      )
    const head = SAY[measure][locale]
    const name =
      index < ALWAYS_SHOWN
        ? head
        : fillText(SAY.boardInvented[locale], { measure: head })
    return `${name}: ${index < shown ? order.join(', ') : SAY.boardHidden[locale]}`
  })
  return fillText(SAY.board[locale], {
    number: openOf(scene).number,
    measures: measures.join('. '),
  })
}

const viewMarks = (scene: Scene): Mark[] => {
  const { state, spec, locale } = scene
  const answers = answersOf(spec, locale)
  return KINDS.map((kind) => {
    if (!state.found.includes(kind)) {
      const isMissed = state.answer?.kind === kind && !state.answer.isRight
      return {
        kind,
        label: SAY[kind][locale],
        status: isMissed ? 'missed' : 'open',
      }
    }
    const at = spec.candidates.findIndex(({ id }) => id === answers[kind])
    return {
      kind,
      label: fillText(SAY[`${kind}Found`][locale], { number: at + 1 }),
      status: 'found',
    }
  })
}

/** Why the answer just given is not the one: the summary itself, or its score. */
const missTextOf = (kind: Kind, isGood: boolean) =>
  kind === 'trap'
    ? isGood
      ? SAY.trapIsGood
      : SAY.trapIsLow
    : isGood
      ? SAY.punishedIsHigh
      : SAY.punishedIsBad

const readScene = (scene: Scene): string => {
  const { state, spec, locale } = scene
  const { at, number, candidate } = openOf(scene)
  if (!candidate) return ''
  const { shared, of, score } = rougeOf(scene, at)
  const values = { number, shared, of, rouge: formatNumber(score, locale, 2) }
  const why = { trap: spec.trapWhy[locale], punished: spec.punishedWhy[locale] }
  const { answer } = state
  if (answer)
    return answer.isRight
      ? why[answer.kind]
      : fillText(missTextOf(answer.kind, candidate.isGood)[locale], values)
  const tone = toneOf(scene, candidate.id)
  const more = state.showsJudge
    ? fillText(SAY.verdict[locale], {
        grade: candidate.judge.score,
        top: TOP_GRADE,
        reason: candidate.judge.reason[locale],
      })
    : tone === 'trap' || tone === 'punished'
      ? why[tone]
      : ''
  return [fillText(SAY.count[locale], values), more].filter(Boolean).join(' ')
}

export const viewOverlapScore = (
  state: OverlapScoreState,
  spec: OverlapScoreSpec,
  locale: Locale,
  drawn: number | null = null,
): OverlapScoreView => {
  const scene = { state, spec, locale }
  const { at, number } = openOf(scene)
  const options = spec.candidates.map(({ id, text }, index) => ({
    id,
    number: index + 1,
    text: text[locale],
  }))
  const reached = isSolved(state)
  return {
    reference: spec.reference[locale],
    options,
    current: options[at] ?? { id: '', number, text: '' },
    ladder: viewLadder(scene, drawn),
    ladderPicture: describeLadder(scene),
    boards: {
      narrow: viewBoard(scene, BOARDS.narrow),
      wide: viewBoard(scene, BOARDS.wide),
    },
    boardPicture: describeBoard(scene),
    ask: reached ? SAY.askDone[locale] : fillText(SAY.ask[locale], { number }),
    marks: viewMarks(scene),
    goal: {
      reached,
      text: reached
        ? spec.finding[locale]
        : fillText(SAY.goal[locale], {
            done: state.found.length,
            total: KINDS.length,
          }),
    },
    reading: readScene(scene),
    isAtStart: isAtStart(state, spec),
  }
}
