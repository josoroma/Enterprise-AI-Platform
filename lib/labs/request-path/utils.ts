import { formatMoney, formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { clamp } from '@/lib/labs/numbers'
import {
  NOTEBOOK,
  PICTURE_REQUEST,
  RANK,
  REQUEST_PATH_TEXT,
  ROAD,
  STATION,
  TOKEN,
  WIDE,
} from '@/lib/labs/request-path/constants'
import type {
  Box,
  Ending,
  LaneGate,
  Outcome,
  PathDrawing,
  PathState,
  Point,
  RequestView,
  Run,
  Span,
  Station,
  StationView,
  Stop,
  Token,
} from '@/lib/labs/request-path/types'
import { allChoices, type Choices, firstMatch } from '@/lib/labs/rules'
import type { RequestPathSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'

/** Better result first; with the same result, the cheaper one. */
const isBetter = (a: Outcome, b: Outcome): boolean =>
  RANK[a.result] !== RANK[b.result]
    ? RANK[a.result] > RANK[b.result]
    : (a.price ?? 0) < (b.price ?? 0)

/** The best ending one request can have with any setting of the path. */
export const bestOutcome = <End extends Outcome>(
  outcomes: readonly End[],
  settings: readonly Choices[],
): End | undefined =>
  settings
    .flatMap((choices) => firstMatch(outcomes, choices) ?? [])
    .reduce<End | undefined>(
      (best, end) => (!best || isBetter(end, best) ? end : best),
      undefined,
    )

/** Whether these settings give a request an ending as good as its best one. */
export const isBest = (
  outcomes: readonly Outcome[],
  choices: Choices,
  best: Outcome | undefined,
): boolean => {
  const mine = firstMatch(outcomes, choices)
  return !!best && !!mine && !isBetter(best, mine)
}

/** How many stations two settings have in a different state. */
export const countChanges = (a: Choices, b: Choices): number =>
  Object.keys(a).filter((id) => a[id] !== b[id]).length

/** Every way to set the stations of a path. */
export const allSettings = ({ stations }: RequestPathSpec): Choices[] =>
  allChoices(
    stations.flatMap(({ id, options }) =>
      options ? [{ id, states: options.map((option) => option.id) }] : [],
    ),
  )

/** The first option of every station, which is how the lab opens. */
export const firstOptions = ({ stations }: RequestPathSpec): Choices =>
  Object.fromEntries(
    stations.flatMap(({ id, options: [first] = [] }) =>
      first ? [[id, first.id]] : [],
    ),
  )

/** The settings that give every request its best ending at the same time. */
export const bestForAll = (spec: RequestPathSpec): Choices[] => {
  const all = allSettings(spec)
  return all.filter((choices) =>
    spec.requests.every(({ outcomes }) =>
      isBest(outcomes, choices, bestOutcome(outcomes, all)),
    ),
  )
}

/** The requests that get their best ending with these settings. */
const bestEnded = (spec: RequestPathSpec, choices: Choices): string[] => {
  const all = allSettings(spec)
  return spec.requests
    .filter(({ outcomes }) =>
      isBest(outcomes, choices, bestOutcome(outcomes, all)),
    )
    .map(({ id }) => id)
}

const idsOf = ({ requests }: RequestPathSpec): string[] =>
  requests.map(({ id }) => id)

const union = (a: readonly string[], b: readonly string[]): string[] => [
  ...new Set([...a, ...b]),
]

export const startPath = (spec: RequestPathSpec): PathState => ({
  choices: firstOptions(spec),
  picked: spec.requests[0]?.id ?? '',
  sent: [],
  solved: [],
  tried: null,
  hasCompared: false,
  isRecording: false,
  last: 'send',
  isMet: false,
})

export const pickRequest = (state: PathState, id: string): PathState => ({
  ...state,
  picked: id,
  last: 'pick',
})

/** The old endings are no longer true, so every request goes back. */
export const setStations = (state: PathState, choices: Choices): PathState =>
  countChanges(state.choices, choices) === 0
    ? state
    : { ...state, choices, sent: [], last: 'send' }

export const setRecording = (
  state: PathState,
  isRecording: boolean,
): PathState => ({ ...state, isRecording, last: 'record' })

/** `together` judges one setting; the others add up what each request got. */
const meetsGoal = (
  spec: RequestPathSpec,
  { choices, sent, solved }: PathState,
): boolean => {
  const ids = idsOf(spec)
  if (spec.goal === 'together') {
    const best = bestEnded(spec, choices)
    return ids.every((id) => sent.includes(id) && best.includes(id))
  }
  // What already ends well does not need to be stopped.
  const fine = spec.goal === 'alone' ? bestEnded(spec, firstOptions(spec)) : []
  return ids.every((id) => solved.includes(id) || fine.includes(id))
}

export const sendRequests = (
  state: PathState,
  spec: RequestPathSpec,
  ids: readonly string[],
): PathState => {
  const { choices, tried } = state
  const best = bestEnded(spec, choices)
  const counts =
    spec.goal !== 'alone' || countChanges(choices, firstOptions(spec)) <= 1
  const next: PathState = {
    ...state,
    sent: union(state.sent, ids),
    solved: counts
      ? union(
          state.solved,
          ids.filter((id) => best.includes(id)),
        )
      : state.solved,
    tried: tried ?? choices,
    hasCompared:
      state.hasCompared || (!!tried && countChanges(tried, choices) > 0),
    last: 'send',
  }
  return { ...next, isMet: state.isMet || meetsGoal(spec, next) }
}

/** Of the settings that are best for all, the one with the most changes. */
export const everyLayer = (spec: RequestPathSpec): Choices => {
  const start = firstOptions(spec)
  return bestForAll(spec).reduce(
    (most, choices) =>
      countChanges(choices, start) > countChanges(most, start) ? choices : most,
    start,
  )
}

/** "Brisa (text, small)" is a name for the model and what to know about it. */
const splitName = (label: string): [badge: string | null, label: string] => {
  const [, name, detail] = /^(\S{1,9}) \((.+)\)$/.exec(label) ?? []
  return name && detail ? [name, detail] : [null, label]
}

/**
 * Whether a rule of some request depends on the station being in this state. A
 * check nobody sets is always in force; one set to a state that no rule names
 * lets everything through.
 */
const isInForce = (
  { requests }: RequestPathSpec,
  { id, options }: Station,
  choice: string | undefined,
): boolean =>
  !options ||
  (choice !== undefined &&
    requests.some(({ outcomes }) =>
      outcomes.some(({ when }) => when[id]?.includes(choice)),
    ))

export const viewStations = (
  spec: RequestPathSpec,
  { choices, hasCompared }: PathState,
  locale: Locale,
): StationView[] =>
  spec.stations.map((station) => {
    const { id, name, kind, options } = station
    const choice = choices[id]
    const at = options?.findIndex((option) => option.id === choice) ?? 0
    const chosen = options?.[at]?.label[locale]
    const [badge, label] =
      chosen && kind === 'model' ? splitName(chosen) : [null, chosen ?? null]
    const isSame = hasCompared && !options && kind !== 'end'
    return {
      id,
      name: name[locale],
      kind,
      label: isSame ? REQUEST_PATH_TEXT.same[locale] : label,
      badge,
      surface: kind !== 'road' ? 'plain' : options && !at ? 'open' : 'walled',
      pages: kind !== 'source' ? 0 : options ? at : 1,
      isShut: kind === 'check' && isInForce(spec, station, choice),
      isSame,
      control:
        options && choice !== undefined
          ? {
              value: choice,
              options: options.map((option) => ({
                value: option.id,
                label: option.label[locale],
              })),
            }
          : null,
    }
  })

/**
 * The check that let a request through and changed its answer: set another way,
 * the request would end at the same station with something else.
 */
const findChange = (
  { stations }: RequestPathSpec,
  outcomes: readonly Outcome[],
  choices: Choices,
  ending: Outcome,
): number | null => {
  const at = stations.findIndex(
    ({ id, kind, options = [] }) =>
      kind === 'check' &&
      ending.when[id] &&
      options.some((option) => {
        const other = firstMatch(outcomes, { ...choices, [id]: option.id })
        return other !== ending && other?.endsAt === ending.endsAt
      }),
  )
  return at < 0 ? null : at
}

export const viewRequests = (
  spec: RequestPathSpec,
  { choices, picked, sent, solved }: PathState,
  locale: Locale,
): RequestView[] => {
  const best = bestEnded(spec, choices)
  return spec.requests.map(({ id, text, outcomes }, index) => {
    const ending = sent.includes(id) ? firstMatch(outcomes, choices) : undefined
    const end = spec.stations.findIndex(
      (station) => station.id === ending?.endsAt,
    )
    const kind = spec.stations[end]?.kind
    const isBest = !!ending && best.includes(id)
    return {
      id,
      number: index + 1,
      text: text[locale],
      // One setting for all has to be judged as it is now.
      isDone: spec.goal === 'together' ? isBest : solved.includes(id),
      isBest,
      isPicked: id === picked,
      end: Math.max(end, 0),
      isHeld: kind === 'check' || kind === 'source',
      changedAt: ending ? findChange(spec, outcomes, choices, ending) : null,
      ending: ending ?? null,
    }
  })
}

export const placeTokens = (
  requests: readonly RequestView[],
  run: Run | null,
): Token[] =>
  requests.map((request, lane) => {
    const { id, number, end, isHeld, changedAt, isPicked, ending } = request
    const at = run?.ids.includes(id) ? Math.min(run.at, end) : end
    const isRunning = at < end
    return {
      id,
      number,
      lane,
      at,
      end,
      isHeld,
      changedAt,
      isPicked,
      isRunning,
      result: isRunning ? null : (ending?.result ?? null),
    }
  })

/** The requests as the words tell them: one on its way has not ended yet. */
export const withoutRun = (
  requests: readonly RequestView[],
  run: Run | null,
): RequestView[] =>
  requests.map((request) =>
    run?.ids.includes(request.id)
      ? {
          ...request,
          isDone: run.done.includes(request.id),
          isBest: false,
          end: 0,
          changedAt: null,
          ending: null,
        }
      : request,
  )

export const gateOf = (
  { isShut }: StationView,
  index: number,
  { at, end, isHeld, changedAt, result }: Token,
): LaneGate | null => {
  if (!isShut) return null
  if (end === index && isHeld && result) return 'stopped'
  if (end <= index || at < index - 0.25) return 'shut'
  return changedAt === index ? 'narrowed' : 'lifted'
}

/**
 * What goes in the notebook beside the model: the requests it worked on. A
 * check that stops one on purpose answers it too, so that is written down. An
 * error on the way leaves nothing to write.
 */
export const listRecords = (
  { stations }: RequestPathSpec,
  requests: readonly RequestView[],
): number[] => {
  const model = stations.findIndex(({ kind }) => kind === 'model')
  return requests
    .filter(
      ({ ending, end }) => ending && (end >= model || ending.result === 'good'),
    )
    .map(({ number }) => number)
}

const wordEnding = (
  id: string,
  { result, text, seconds, price }: Outcome,
  locale: Locale,
): Omit<Ending, 'number'> => ({
  result,
  verdict: REQUEST_PATH_TEXT[result][locale],
  text:
    seconds !== undefined && price !== undefined
      ? fillText(REQUEST_PATH_TEXT.cost[locale], {
          text: text[locale],
          time: formatTime(seconds, 'second', locale),
          price: formatMoney(price, locale),
        })
      : text[locale],
  hasPicture: id === PICTURE_REQUEST && result === 'good',
})

export const viewEnding = (
  { id, number, ending }: RequestView,
  locale: Locale,
): Ending | null => ending && { number, ...wordEnding(id, ending, locale) }

/** Every ending there can be, to keep room for the tallest from the start. */
export const listEndings = (
  { requests }: RequestPathSpec,
  locale: Locale,
): Omit<Ending, 'number'>[] =>
  requests
    .flatMap(({ id, outcomes }) =>
      outcomes.map((ending) => wordEnding(id, ending, locale)),
    )
    .filter(
      ({ text }, index, all) =>
        all.findIndex((ending) => ending.text === text) === index,
    )

const readWhere = (
  { stations }: RequestPathSpec,
  { number, end, isHeld, changedAt, ending }: RequestView,
  locale: Locale,
): string => {
  const arrived = changedAt === null ? 'arrived' : 'arrivedChanged'
  return fillText(
    REQUEST_PATH_TEXT[ending ? (isHeld ? 'stopped' : arrived) : 'unsent'][
      locale
    ],
    {
      number,
      start: stations[0]?.name[locale] ?? '',
      station: stations[end]?.name[locale] ?? '',
      check: stations[changedAt ?? -1]?.name[locale] ?? '',
    },
  )
}

const readWaiting = (
  { stations, requests }: RequestPathSpec,
  locale: Locale,
): string =>
  fillText(REQUEST_PATH_TEXT.waiting[locale], {
    total: requests.length,
    start: stations[0]?.name[locale] ?? '',
  })

/** More than one change from the start, where each one has to show its work. */
const readChanges = (
  spec: RequestPathSpec,
  { choices, isMet }: PathState,
  locale: Locale,
): string => {
  const n = countChanges(choices, firstOptions(spec))
  return spec.goal === 'alone' && !isMet && n > 1
    ? fillText(REQUEST_PATH_TEXT.tooMany[locale], { n })
    : ''
}

/** It ended as well as it can, and another option does the same for less. */
const isDearer = (
  spec: RequestPathSpec,
  { id, isBest, ending }: RequestView,
): boolean => {
  const outcomes = spec.requests.find((request) => request.id === id)?.outcomes
  const best = bestOutcome(outcomes ?? [], allSettings(spec))
  return !!ending && !isBest && best?.result === ending.result
}

/** How good an ending is next to the best one its request can have. */
const readVerdict = (
  spec: RequestPathSpec,
  request: RequestView,
  state: PathState,
  locale: Locale,
): string => {
  const { id, isBest } = request
  if (!isBest)
    return REQUEST_PATH_TEXT[
      isDearer(spec, request) ? 'isCheaper' : 'canImprove'
    ][locale]
  const wasBest = bestEnded(spec, firstOptions(spec)).includes(id)
  return (
    (!wasBest && readChanges(spec, state, locale)) ||
    REQUEST_PATH_TEXT.isBest[locale]
  )
}

/** What is on the road now, while it moves. */
export const readRun = (
  requests: readonly RequestView[],
  { ids }: Run,
  locale: Locale,
): string => {
  const [moving, ...others] = requests.filter(({ id }) => ids.includes(id))
  return others.length > 0
    ? fillText(REQUEST_PATH_TEXT.allMoving[locale], { total: ids.length })
    : fillText(REQUEST_PATH_TEXT.oneMoving[locale], {
        number: moving?.number ?? '',
      })
}

/** One or two sentences about what the drawing shows now. */
export const readPath = (
  spec: RequestPathSpec,
  state: PathState,
  requests: readonly RequestView[],
  locale: Locale,
): string => {
  const { record } = spec
  const total = requests.length
  const ended = requests.filter(({ ending }) => ending)
  const picked = requests.find(({ isPicked }) => isPicked)
  if (ended.length === 0 || !picked)
    return state.tried
      ? REQUEST_PATH_TEXT.changed[locale]
      : readWaiting(spec, locale)
  const kept =
    record && listRecords(spec, requests).length > 0
      ? record[state.isRecording ? 'on' : 'off'][locale]
      : ''
  if (kept && state.last === 'record') return kept
  if (state.last === 'send' && ended.length === total) {
    const n = requests.filter(({ isBest }) => isBest).length
    const tally = fillText(REQUEST_PATH_TEXT.tally[locale], { n, total })
    const dearer = requests
      .filter((request) => isDearer(spec, request))
      .map(({ number }) =>
        fillText(REQUEST_PATH_TEXT.costsMore[locale], { number }),
      )
    return [tally, ...dearer, readChanges(spec, state, locale), kept]
      .filter(Boolean)
      .join(' ')
  }
  const where = readWhere(spec, picked, locale)
  return picked.ending
    ? `${where} ${readVerdict(spec, picked, state, locale)}`
    : where
}

/** The drawing in words, for who does not see it. */
export const describePath = (
  spec: RequestPathSpec,
  stations: readonly StationView[],
  requests: readonly RequestView[],
  locale: Locale,
): string =>
  fillText(REQUEST_PATH_TEXT.picture[locale], {
    total: stations.length,
    stations: stations
      .map(({ name, control }) => {
        const chosen = control?.options.find(
          ({ value }) => value === control.value,
        )
        return chosen ? `${name} (${chosen.label})` : name
      })
      .join(', '),
    requests: requests.some(({ ending }) => ending)
      ? requests
          .map((request) =>
            [
              readWhere(spec, request, locale),
              request.ending &&
                REQUEST_PATH_TEXT[request.ending.result][locale],
            ]
              .filter(Boolean)
              .join(' '),
          )
          .join(' ')
      : readWaiting(spec, locale),
  })

// The road, across its lanes.

export const measureRoad = (lanes: number, lane: number): number =>
  lanes * lane + 2 * ROAD.edge

export const laneOnPhone = (lanes: number): number =>
  lanes > ROAD.few ? ROAD.lane.many : ROAD.lane.few

export const laneCenter = (index: number, lane: number): number =>
  ROAD.edge + (index + 0.5) * lane

/** Where each half of a lane's door starts across the road, and its size. */
export const splitDoor = (
  index: number,
  lanes: number,
  lane: number,
): [near: Span, far: Span] => {
  const middle = laneCenter(index, lane)
  // The first and the last door reach the posts.
  const from = index === 0 ? 0 : middle - lane / 2
  const to = index === lanes - 1 ? measureRoad(lanes, lane) : middle + lane / 2
  return [
    [from, middle - from],
    [middle, to - middle],
  ]
}

/**
 * A box of a station, given along the road and across it. On a phone the road
 * goes down the page, and in a wide lab it goes to the right.
 */
export const turnBox = (isDown: boolean, along: Span, across: Span): Box =>
  isDown
    ? { x: across[0], y: along[0], width: across[1], height: along[1] }
    : { x: along[0], y: across[0], width: along[1], height: across[1] }

/** How far in front of its station a request stops. */
const holdBack = (): number => TOKEN.length / 2 + TOKEN.gap

export const placeStation = (index: number, stations: number): number =>
  WIDE.margin +
  (index * (WIDE.width - 2 * WIDE.margin)) / Math.max(stations - 1, 1)

/** Where a request is along the wide road. */
export const placeWide = (
  { at, end, isHeld }: Token,
  stations: number,
): number => {
  const stop = (index: number): number =>
    placeStation(index, stations) -
    (isHeld && index === end && end > 0 ? holdBack() : 0)
  const from = Math.floor(at)
  return (
    stop(from) +
    (stop(Math.min(from + 1, stations - 1)) - stop(from)) * (at - from)
  )
}

/**
 * On a phone each station is a row, with the road above its line and below it.
 * A request leaves one half for the other halfway between two stations. This
 * is the share of a half that it has covered, and how far back it stays to
 * end in front of a check.
 */
export const placeInRow = (
  { at, end, isHeld }: Token,
  index: number,
): {
  above: number
  below: number
  back: number
  isIn: 'above' | 'below' | null
} => {
  const share = (from: number): number => clamp((at - from) * 2, 0, 1)
  const above = index === 0 ? 1 : share(index - 0.5)
  const below = share(index)
  const back = isHeld && index === end ? holdBack() * above : 0
  const isAbove = index === 0 ? at === 0 : at > index - 0.5 && at <= index
  return {
    above,
    below,
    back,
    isIn: isAbove ? 'above' : at > index && at <= index + 0.5 ? 'below' : null,
  }
}

/** The wide drawing: its sizes, and each station with its road and words. */
export const drawWide = ({
  stations,
  tokens,
  notebook,
}: Pick<PathDrawing, 'stations' | 'tokens' | 'notebook'>): {
  top: number
  road: number
  height: number
  stops: Stop[]
} => {
  const { name, label } = WIDE
  const count = stations.length
  const step = placeStation(1, count) - placeStation(0, count)
  const top = notebook
    ? measureNotebook(tokens.length) + NOTEBOOK.stem + STATION.overhang + 2
    : STATION.overhang + 2
  const road = measureRoad(tokens.length, WIDE.lane)
  const under = top + road + STATION.overhang + name.line + 3
  const drawn = stations.map((station, index) => {
    const x = placeStation(index, count)
    const isFirst = index === 0
    const isLast = index === count - 1
    // The first and the last name have the side of the drawing close.
    const room = isFirst || isLast ? Math.min(step, 2 * WIDE.margin) : step
    const wrap = (text: string): string[] =>
      wrapLines(text, Math.floor(room / WIDE.character), 2)
    const names = wrap(station.name)
    const next = under + names.length * name.line
    const line = (text: string, at: number) => ({
      text,
      y: next + at * label.line,
    })
    const stop: Stop = {
      station,
      x,
      from: isFirst ? x - WIDE.margin / 2 : x - step / 2,
      to: isLast ? x + WIDE.margin / 2 : x + step / 2,
      names: names.map((text, at) => ({ text, y: under + at * name.line })),
      labels: station.label ? wrap(station.label).map(line) : [],
    }
    // Room for any option, so choosing one never moves what is below.
    const lines = Math.max(
      1,
      ...(station.control?.options ?? []).map((option) => {
        const [, words] = splitName(option.label)
        return wrap(station.badge ? words : option.label).length
      }),
    )
    return { stop, foot: next + (lines - 1) * label.line }
  })
  const stops = drawn.map(({ stop }) => stop)
  const foot = Math.max(...drawn.map((item) => item.foot))
  return { top, road, height: foot + 6, stops }
}

/** Where each number goes in the notebook, two to a line. */
export const placeRecord = (index: number): Point => ({
  x: NOTEBOOK.edge + (index % 2) * NOTEBOOK.column,
  y: NOTEBOOK.edge + (Math.floor(index / 2) + 0.5) * NOTEBOOK.line,
})

export const measureNotebook = (requests: number): number =>
  Math.ceil(requests / 2) * NOTEBOOK.line + 2 * NOTEBOOK.edge
