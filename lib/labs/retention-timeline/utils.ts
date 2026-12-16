import { formatList, formatTime } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  DAYS_IN_A_YEAR,
  LETTER,
  MAP,
  NEVER,
  STATE_WORDS,
  RETENTION_TIMELINE_TEXT as TEXT,
} from '@/lib/labs/retention-timeline/constants'
import type {
  CellState,
  Dates,
  Event,
  Frame,
  JudgedRule,
  MapPicture,
  Moved,
  Place,
  Plan,
  Reach,
  RetentionState,
  Route,
  Rule,
  RuleView,
  SpotState,
  Stop,
  Test,
  Track,
  TrackPicture,
  Window,
  Word,
} from '@/lib/labs/retention-timeline/types'
import type { RetentionTimelineSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'

type Spec = RetentionTimelineSpec

const toDays = (stop: Stop | undefined): number =>
  stop === undefined || stop === 'never' ? Infinity : stop

export const dateKey = (track: string, event: Event): string =>
  `${track}.${event}`

export const meets = (
  test: Test,
  plan: Plan,
  places: readonly Place[],
  routes: readonly Route[],
): boolean => {
  if (test.kind === 'place') {
    const place = places.find(({ id }) => id === plan.place)
    const route = routes.find(({ id }) => id === plan.route)
    return place?.area === test.area && route?.leavesArea === false
  }
  const days = toDays(plan.days[dateKey(test.track, test.event)])
  return (
    (!test.needsRecord || plan.isRecording) &&
    days >= (test.min ?? 0) &&
    days <= (test.max ?? Infinity)
  )
}

/**
 * Data is deleted after it is archived. Moving one date past the other takes
 * the other along to the nearest stop that keeps the order.
 */
export const keepOrder = (
  dates: Dates,
  days: { archive?: Stop; delete: Stop },
  moved: 'archive' | 'delete',
): { archive?: Stop; delete: Stop } => {
  const { archive } = days
  if (archive === undefined || archive === 'never') return days
  if (toDays(days.delete) > archive) return days
  return moved === 'archive'
    ? {
        ...days,
        delete: dates.delete.find((at) => toDays(at) > archive) ?? 'never',
      }
    : {
        ...days,
        archive:
          dates.archive?.findLast((at) => toDays(at) < toDays(days.delete)) ??
          'never',
      }
}

export const isInOrder = (days: { archive?: Stop; delete: Stop }): boolean =>
  days.archive === undefined ||
  days.archive === 'never' ||
  toDays(days.delete) > days.archive

/** A route made for one area is only offered to places in it. */
export const isOffered = (route: Route, place: Place): boolean =>
  !route.areas || route.areas.includes(place.area)

const dateOf = (plan: Plan, track: string, event: Event): Stop =>
  plan.days[dateKey(track, event)] ?? NEVER

export const startRetention = ({
  tracks,
  places,
  routes,
}: Spec): RetentionState => {
  const days = Object.fromEntries(
    tracks.flatMap(({ id, archive, delete: end }) => [
      ...(archive ? [[dateKey(id, 'archive'), archive.start] as const] : []),
      [dateKey(id, 'delete'), end.start] as const,
    ]),
  )
  return {
    plan: {
      days,
      isRecording: false,
      place: places[0]?.id ?? '',
      route: routes[0]?.id ?? '',
    },
    asked: days,
    before: null,
    moved: null,
    isDone: false,
  }
}

/** Every rule with its number, in the order of the settings. */
export const judgeRules = (
  { rules, places, routes }: Spec,
  plan: Plan,
): JudgedRule[] =>
  rules.map((rule, index) => ({
    rule,
    number: index + 1,
    isMet: meets(rule.test, plan, places, routes),
  }))

const change = (
  state: RetentionState,
  plan: Plan,
  moved: Moved,
  asked: Plan['days'] = plan.days,
): RetentionState => ({ ...state, plan, asked, before: state.plan, moved })

/**
 * Judges the goal once the reader lets go. A finger on its way to another date
 * passes over the right ones, and that meets nothing.
 */
export const settle = (spec: Spec, state: RetentionState): RetentionState =>
  !state.isDone && judgeRules(spec, state.plan).every(({ isMet }) => isMet)
    ? { ...state, isDone: true }
    : state

/**
 * While the reader keeps moving one date, the other one only gives way as far
 * as it has to. Moving something else accepts both dates where they are.
 */
export const moveDate = (
  spec: Spec,
  state: RetentionState,
  trackId: string,
  event: Event,
  stop: Stop,
): RetentionState => {
  const { plan } = state
  const track = spec.tracks.find(({ id }) => id === trackId)
  if (!track || dateOf(plan, trackId, event) === stop) return state
  const moved = dateKey(trackId, event)
  const asked = {
    ...(state.moved === moved ? state.asked : plan.days),
    [moved]: stop,
  }
  const askedOf = (each: Event): Stop => asked[dateKey(trackId, each)] ?? NEVER
  const { archive, delete: gone } = keepOrder(
    {
      ...(track.archive ? { archive: track.archive.stops } : {}),
      delete: track.delete.stops,
    },
    {
      ...(track.archive ? { archive: askedOf('archive') } : {}),
      delete: askedOf('delete'),
    },
    event,
  )
  const days = {
    ...plan.days,
    ...(archive === undefined
      ? {}
      : { [dateKey(trackId, 'archive')]: archive }),
    [dateKey(trackId, 'delete')]: gone,
  }
  return change(state, { ...plan, days }, moved, asked)
}

export const setRecording = (
  state: RetentionState,
  isRecording: boolean,
): RetentionState => change(state, { ...state.plan, isRecording }, 'record')

export const offeredRoutes = (
  { places, routes }: Spec,
  placeId: string,
): Route[] => {
  const place = places.find(({ id }) => id === placeId)
  return place ? routes.filter((route) => isOffered(route, place)) : []
}

/** A route that does not go with the new place gives way to the first that does. */
export const setPlace = (
  spec: Spec,
  state: RetentionState,
  place: string,
): RetentionState => {
  if (state.plan.place === place) return state
  const offered = offeredRoutes(spec, place)
  const route = offered.find(({ id }) => id === state.plan.route) ?? offered[0]
  return route
    ? change(state, { ...state.plan, place, route: route.id }, 'place')
    : state
}

export const setRoute = (
  state: RetentionState,
  route: string,
): RetentionState =>
  state.plan.route === route
    ? state
    : change(state, { ...state.plan, route }, 'route')

/** The dates of all the sliders, in order, with "never" at the end. */
export const listMarks = ({ tracks }: Spec): Stop[] => {
  const stops = tracks.flatMap((track) => [
    ...(track.archive?.stops ?? []),
    ...track.delete.stops,
  ])
  const dated = [...new Set(stops)].flatMap((stop) =>
    stop === NEVER ? [] : [stop],
  )
  return [
    ...dated.sort((a, b) => a - b),
    ...(stops.includes(NEVER) ? [NEVER] : []),
  ] as Stop[]
}

/** The places of a slider: 0 is today, and the marks come after it. */
const positionOf = (marks: readonly Stop[], stop: Stop): number =>
  marks.indexOf(stop) + 1

/**
 * The stop a slider lands on, because not every mark is one of its stops. A
 * finger takes the nearest one. A key takes the next one that way, or it would
 * never get over the gap.
 */
export const landOn = (
  marks: readonly Stop[],
  stops: readonly Stop[],
  from: Stop,
  position: number,
  isDragging: boolean,
): Stop => {
  const far = (stop: Stop) => Math.abs(positionOf(marks, stop) - position)
  if (isDragging)
    return stops.reduce(
      (best, stop) => (far(stop) < far(best) ? stop : best),
      from,
    )
  const ahead =
    position >= positionOf(marks, from)
      ? (stops.find((stop) => positionOf(marks, stop) >= position) ??
        stops.at(-1))
      : (stops.findLast((stop) => positionOf(marks, stop) <= position) ??
        stops[0])
  return ahead ?? from
}

const isInYears = (days: number): boolean => days % DAYS_IN_A_YEAR === 0

/** "90 días", "5 años" or "nunca". */
export const formatStop = (stop: Stop, locale: Locale): string => {
  if (stop === NEVER) return TEXT.never[locale]
  return isInYears(stop)
    ? formatTime(stop / DAYS_IN_A_YEAR, 'year', locale)
    : formatTime(stop, 'day', locale)
}

/** A date as a slider shows it, over the marks of the drawing above it. */
export const viewDate = (
  marks: readonly Stop[],
  stop: Stop,
  locale: Locale,
): { display: string; value: number; max: number } => ({
  display: formatStop(stop, locale),
  value: positionOf(marks, stop),
  max: marks.length,
})

/** "90" and "días" apart, so the unit is written once under its marks. */
const splitStop = (stop: number, locale: Locale): [string, string] => {
  const text = formatStop(stop, locale)
  const number = text.match(/[\d,.]+/)?.[0] ?? ''
  return [number, text.replace(number, '').trim()]
}

type Axis = {
  marks: readonly Stop[]
  /** The x of a position. 0 is today. */
  at: (position: number) => number
}

const measureAxis = (marks: readonly Stop[], frame: Frame): Axis => ({
  marks,
  at: (position) =>
    frame.inset +
    (position * (frame.width - 2 * frame.inset)) / Math.max(1, marks.length),
})

const drawWindow = (
  { rule: { id, test }, number, isMet }: JudgedRule,
  date: Stop,
  { marks, at }: Axis,
  { lane }: Frame,
  y: number,
): Window[] => {
  if (test.kind !== 'days') return []
  const { min = 0, max = Infinity } = test
  const first = marks.findIndex((mark) => toDays(mark) >= min)
  const last = marks.findLastIndex((mark) => toDays(mark) <= max)
  const cap = lane.bar / 2
  const left = min === 0 ? at(0) : at(first + 1) - cap
  const right = at(last + 1) + cap
  const days = toDays(date)
  return [
    {
      id,
      number,
      y,
      x: left,
      width: right - left,
      isOpenEnd: max === Infinity,
      badgeX: min === 0 ? right + 3 + lane.badge : left - 3 - lane.badge,
      puckX: at(positionOf(marks, date)),
      isInside: days >= min && days <= max,
      isMet,
    },
  ]
}

/** Days, then years: each unit goes once, in the middle of its marks. */
const listUnits = (
  { marks, at }: Axis,
  locale: Locale,
): TrackPicture['units'] => {
  const dated = marks.flatMap((stop, index) =>
    stop === NEVER ? [] : [{ stop, x: at(index + 1) }],
  )
  const starts = dated.filter(
    ({ stop }, index) =>
      isInYears(stop) !== isInYears(dated[index - 1]?.stop ?? NaN) ||
      index === 0,
  )
  return starts.flatMap((start, index) => {
    const next = starts[index + 1]
    const group = dated.slice(
      dated.indexOf(start),
      next ? dated.indexOf(next) : undefined,
    )
    const last = group.at(-1)
    return last
      ? [
          {
            id: String(start.stop),
            x: (start.x + last.x) / 2,
            text: splitStop(last.stop, locale)[1],
          },
        ]
      : []
  })
}

/** One kind of data as a band of time, with the rules that ask for its dates. */
export const drawTrack = (
  spec: Spec,
  track: Track,
  plan: Plan,
  frame: Frame,
  locale: Locale,
): TrackPicture => {
  const { top, lane, band, axis: scale } = frame
  const axis = measureAxis(listMarks(spec), frame)
  const { marks, at } = axis
  const archive = dateOf(plan, track.id, 'archive')
  const gone = dateOf(plan, track.id, 'delete')
  const isArchived = track.archive !== undefined && archive !== NEVER
  const isRecorded = !track.needsRecord || plan.isRecording
  const deleteAt = positionOf(marks, gone)
  const archiveAt = isArchived ? positionOf(marks, archive) : deleteAt

  const units = listUnits(axis, locale)

  const rulesFor = (event: Event) =>
    judgeRules(spec, plan).filter(
      ({ rule: { test } }) =>
        test.kind === 'days' && test.track === track.id && test.event === event,
    )
  const above = rulesFor('archive')
  const below = rulesFor('delete')
  const roomFor = (rules: JudgedRule[]) =>
    rules.length ? rules.length * lane.height + band.gap : 0
  const bandTop = top + roomFor(above)
  const bandBottom = bandTop + band.height
  const axisTop = bandBottom + roomFor(below)
  const rows = (rules: JudgedRule[], date: Stop, start: number) =>
    rules.flatMap((rule, index) =>
      drawWindow(rule, date, axis, frame, start + (index + 0.5) * lane.height),
    )

  const stateAt = (position: number): CellState => {
    if (position > deleteAt) return 'gone'
    return position > archiveAt ? 'archived' : 'at-hand'
  }
  const word = (state: CellState, from: number, to: number): Word[] => {
    const text = STATE_WORDS[state][locale]
    // The archive needs its name more than the dashed outlines need theirs.
    const room = at(to) - at(from) - (state === 'gone' ? 8 : 4)
    return isRecorded && room >= text.length * LETTER * frame.fontSize
      ? [{ state, text, x: (at(from) + at(to)) / 2 }]
      : []
  }

  return {
    frame,
    height: axisTop + scale.height,
    marks: marks.map((stop, index) => ({
      id: String(stop),
      x: at(index + 1),
      label: stop === NEVER ? TEXT.never[locale] : splitStop(stop, locale)[0],
      isSet: stop === gone || (track.archive !== undefined && stop === archive),
    })),
    units,
    scaleX: units[1]
      ? ((units[0]?.x ?? 0) + units[1].x) / 2
      : frame.width - frame.inset - 2 * scale.unitY,
    band: {
      y: bandTop,
      height: band.height,
      start: at(0),
      end: at(marks.length),
      archiveX: at(archiveAt),
      deleteX: at(deleteAt),
      isForever: gone === NEVER,
      isArchived,
      isRecorded,
    },
    cells: marks.map((stop, index) => ({
      id: String(stop),
      x: at(index + 0.5),
      state: stateAt(index + 0.5),
    })),
    words: [
      ...word('at-hand', 0, archiveAt),
      ...word('archived', archiveAt, deleteAt),
      ...word('gone', deleteAt, marks.length),
    ],
    windows: [
      ...rows(above, archive, top),
      ...rows(below, gone, bandBottom + band.gap),
    ],
    lines: [
      ...(track.archive
        ? [
            {
              event: 'archive' as const,
              x: at(positionOf(marks, archive)),
              top,
              bottom: bandTop,
            },
          ]
        : []),
      {
        event: 'delete',
        x: at(deleteAt),
        top: bandBottom,
        bottom: axisTop,
      },
    ],
  }
}

/** A profile names its areas. Without them, the request stays where it is. */
export const reachOf = ({ leavesArea, areas }: Route): Reach => {
  if (leavesArea) return 'world'
  return areas ? 'area' : 'place'
}

type Point = { x: number; y: number }

type Box = { left: number; right: number; top: number; bottom: number }

/** How much of a curve runs behind a name or a Region it does not go to. */
const countHidden = (
  [from, middle, to]: readonly [Point, Point, Point],
  others: readonly Box[],
): number =>
  Array.from({ length: 41 }, (_, index) => index / 40).filter((t) => {
    const on = (axis: 'x' | 'y') =>
      (1 - t) ** 2 * from[axis] +
      2 * t * (1 - t) * middle[axis] +
      t ** 2 * to[axis]
    const [x, y] = [on('x'), on('y')]
    return others.some(
      ({ left, right, top, bottom }) =>
        x > left && x < right && y > top && y < bottom,
    )
  }).length

/**
 * A line that bends a little, so several from one place can be told apart. It
 * bends up, or down when that keeps it clear of what it does not join.
 */
const bend = (from: Point, to: Point, others: readonly Box[]): string => {
  const [dx, dy] = [to.x - from.x, to.y - from.y]
  const length = Math.hypot(dx, dy) || 1
  const through = (side: 1 | -1): Point => {
    const lift = Math.min(14, length * 0.12) * side * (dx < 0 ? 1 : -1)
    return {
      x: Math.round((from.x + to.x) / 2 - (dy / length) * lift),
      y: Math.round((from.y + to.y) / 2 + (dx / length) * lift),
    }
  }
  const [up, down] = [through(1), through(-1)]
  const { x, y } =
    countHidden([from, down, to], others) < countHidden([from, up, to], others)
      ? down
      : up
  return `M${from.x} ${from.y}Q${x} ${y} ${to.x} ${to.y}`
}

/** Where the data is kept, and every Region where the model may work on it. */
export const drawMap = (spec: Spec, plan: Plan, locale: Locale): MapPicture => {
  const { places, routes, area } = spec
  const route = routes.find(({ id }) => id === plan.route)
  const reach = route ? reachOf(route) : 'place'
  const sideOf = (place: Place) =>
    place.area === area.id ? 'inside' : 'outside'
  const named = places.flatMap((place) => {
    const side = sideOf(place)
    const before = places.slice(0, places.indexOf(place))
    const spot = MAP[side][before.filter((p) => sideOf(p) === side).length]
    return spot
      ? [{ id: place.id, name: place.name[locale], side, ...spot }]
      : []
  })
  const others = (['inside', 'outside'] as const).flatMap((side) =>
    MAP.others[side].map((spot, index) => ({
      id: `${side}-${index}`,
      side,
      ...spot,
    })),
  )
  const home = named.find(({ id }) => id === plan.place)
  const rule = judgeRules(spec, plan).find(
    ({ rule: { test } }) => test.kind === 'place',
  )
  const stateOf = (spot: { id: string; side: string }): SpotState => {
    const isUsed =
      spot.id === home?.id ||
      reach === 'world' ||
      (reach === 'area' && spot.side === home?.side)
    if (!isUsed) return 'idle'
    return rule && spot.side === 'outside' ? 'breaks' : 'used'
  }
  const spots = named.map((place) => {
    const isStored = place.id === home?.id
    return {
      id: place.id,
      x: place.x,
      y: place.y,
      lines: wrapLines(place.name, MAP.letters, 2),
      nameY: MAP.nameY[isStored ? 'stored' : 'dot'],
      isStored,
      isInside: place.side === 'inside',
      state: stateOf(place),
    }
  })
  const around = ({ x, y }: Point, lines: readonly string[]): Box => {
    const letters = Math.max(...lines.map((line) => line.length))
    const half = (letters * LETTER * MAP.fontSize) / 2 + 3
    return {
      left: x - half,
      right: x + half,
      top: y - MAP.fontSize,
      bottom: y + (lines.length - 1) * MAP.lineHeight + 5,
    }
  }
  const names = [
    around(MAP.title, [area.name[locale]]),
    ...spots.map(({ x, y, lines, nameY }) =>
      around({ x, y: y + nameY }, lines),
    ),
  ]
  const dotsBeside = (from: Point, to: Point): Box[] =>
    [...named, ...others].flatMap(({ x, y }) =>
      [from, to].some((end) => end.x === x && end.y === y)
        ? []
        : [{ left: x - 8, right: x + 8, top: y - 8, bottom: y + 8 }],
    )
  return {
    world: wrapLines(TEXT.world[locale], MAP.world.letters, 2),
    places: spots,
    others: others.map((spot) => ({
      id: spot.id,
      x: spot.x,
      y: spot.y,
      state: stateOf(spot),
    })),
    links: home
      ? [...named, ...others]
          .filter((spot) => spot.id !== home.id && stateOf(spot) !== 'idle')
          .map((spot) => ({
            id: `${home.id}-${plan.route}-${spot.id}`,
            d: bend(home, spot, [...names, ...dotsBeside(home, spot)]),
            state: stateOf(spot),
          }))
      : [],
    number: rule?.number ?? null,
    isMet: rule?.isMet ?? false,
  }
}

const listNumbers = (rules: readonly JudgedRule[], locale: Locale): string =>
  formatList(
    rules.map(({ number }) => String(number)),
    locale,
  )

/** One rule with its text and a reason, or several by their numbers only. */
const tellRules = (
  outcome: 'readGained' | 'readLost' | 'readMissing' | 'readStill',
  rules: readonly JudgedRule[],
  locale: Locale,
  why: (rule: JudgedRule) => string = ({ rule }) => rule.why[locale],
): string => {
  const [first, second] = rules
  if (!first) return ''
  return fillText(
    TEXT[second ? (`${outcome}Many` as const) : outcome][locale],
    {
      numbers: listNumbers(rules, locale),
      text: first.rule.text[locale],
      why: why(first),
    },
  )
}

const nameOf = (
  items: readonly (Place | Route)[],
  id: string,
  locale: Locale,
): string => items.find((item) => item.id === id)?.name[locale] ?? ''

/** What a plan does that the rule does not allow. */
const explainBreak = (
  { record, places }: Spec,
  plan: Plan,
  { rule: { test } }: JudgedRule,
  locale: Locale,
): string => {
  if (test.kind === 'place')
    return places.find(({ id }) => id === plan.place)?.area === test.area
      ? TEXT.readWorld[locale]
      : fillText(TEXT.whyOutside[locale], {
          place: nameOf(places, plan.place, locale),
        })
  if (test.needsRecord && !plan.isRecording)
    return fillText(TEXT.readRecordOff[locale], {
      record: record.label[locale],
    })
  const stop = dateOf(plan, test.track, test.event)
  const isEarly = toDays(stop) < (test.min ?? 0)
  const late = stop === NEVER ? TEXT.whyNever : TEXT.whyLate
  return fillText((isEarly ? TEXT.whyEarly : late)[locale], {
    date: formatStop(stop, locale),
    limit: formatStop((isEarly ? test.min : test.max) ?? NEVER, locale),
  })
}

/** What the reader sees after the last change, rules apart. */
const readChange = (
  spec: Spec,
  plan: Plan,
  moved: Moved,
  locale: Locale,
): string => {
  const record = spec.record.label[locale]
  const isOfRecord =
    moved === 'record' ||
    spec.tracks.some(
      ({ id, needsRecord }) => needsRecord && moved.startsWith(`${id}.`),
    )
  if (isOfRecord && !plan.isRecording)
    return fillText(TEXT.readRecordOff[locale], { record })
  if (moved === 'record') return fillText(TEXT.readRecordOn[locale], { record })
  if (moved === 'place')
    return fillText(TEXT.readStored[locale], {
      place: nameOf(spec.places, plan.place, locale),
    })
  if (moved === 'route') {
    const route = spec.routes.find(({ id }) => id === plan.route)
    const said = {
      world: TEXT.readWorld,
      area: TEXT.readArea,
      place: TEXT.readSame,
    }
    return said[route ? reachOf(route) : 'place'][locale]
  }
  const stop = plan.days[moved] ?? NEVER
  const [dated, never] = moved.endsWith('.archive')
    ? [TEXT.readArchive, TEXT.readNoArchive]
    : [TEXT.readDelete, TEXT.readNoDelete]
  return stop === NEVER
    ? never[locale]
    : fillText(dated[locale], { date: formatStop(stop, locale) })
}

/** Moving one thing can take another along, and the reader has to know. */
const readPush = (
  spec: Spec,
  before: Plan,
  { plan, asked }: RetentionState,
  moved: Moved,
  locale: Locale,
): string => {
  const other = Object.keys(plan.days).find(
    (key) => key !== moved && plan.days[key] !== before.days[key],
  )
  if (other) {
    const was = toDays(before.days[other])
    const isBack =
      Math.sign(toDays(asked[other]) - was) ===
      Math.sign(toDays(plan.days[other]) - was)
    const back =
      plan.days[other] === asked[other] ? TEXT.readBack : TEXT.readBackPartly
    return fillText((isBack ? back : TEXT.readPushed)[locale], {
      other: (other.endsWith('.archive')
        ? TEXT.archiveAfter
        : TEXT.deleteAfter)[locale],
      date: formatStop(plan.days[other] ?? NEVER, locale),
    })
  }
  return moved === 'place' && plan.route !== before.route
    ? fillText(TEXT.readRouteMoved[locale], {
        route: nameOf(spec.routes, before.route, locale),
        place: nameOf(spec.places, plan.place, locale),
        next: nameOf(spec.routes, plan.route, locale),
      })
    : ''
}

/** Whether a rule looks at what the reader moved. */
const concerns = (
  { tracks }: Spec,
  { rule: { test } }: JudgedRule,
  moved: Moved,
): boolean => {
  if (test.kind === 'place') return moved === 'place' || moved === 'route'
  return moved === 'record'
    ? tracks.some(({ id, needsRecord }) => id === test.track && needsRecord)
    : moved === dateKey(test.track, test.event)
}

const tellDates = (track: Track, plan: Plan, locale: Locale): string => {
  const archive = dateOf(plan, track.id, 'archive')
  const gone = dateOf(plan, track.id, 'delete')
  const fill = (text: string, stop: Stop) =>
    fillText(text, { date: formatStop(stop, locale) })
  const dates = [
    track.archive && archive !== NEVER
      ? fill(TEXT.dateArchive[locale], archive)
      : '',
    gone === NEVER
      ? TEXT.dateNoDelete[locale]
      : fill(TEXT.dateDelete[locale], gone),
  ]
  return `${track.name[locale]}: ${dates.filter(Boolean).join(', ')}.`
}

/** The rules that go beside one of the drawings. */
export const viewRules = (
  rules: readonly JudgedRule[],
  belongs: (rule: Rule) => boolean,
  locale: Locale,
): RuleView[] =>
  rules
    .filter(({ rule }) => belongs(rule))
    .map(({ rule, number, isMet }) => ({
      id: rule.id,
      number,
      text: rule.text[locale],
      why: rule.why[locale],
      isMet,
    }))

export const countMet = (rules: readonly JudgedRule[]): number =>
  rules.filter(({ isMet }) => isMet).length

export const readPlan = (
  spec: Spec,
  state: RetentionState,
  locale: Locale,
): string => {
  const { plan, before, moved } = state
  const rules = judgeRules(spec, plan)
  const total = rules.length
  const count = countMet(rules)
  if (!before || moved === null)
    return fillText(TEXT.readStart[locale], { count, total })
  if (count === total)
    return fillText(TEXT.readDone[locale], {
      total,
      tracks: spec.tracks
        .map((track) => tellDates(track, plan, locale))
        .join(' '),
      place: nameOf(spec.places, plan.place, locale),
      route: nameOf(spec.routes, plan.route, locale),
    })

  const was = judgeRules(spec, before)
  const gained = rules.filter(({ isMet }, at) => isMet && !was[at]?.isMet)
  const lost = rules.filter(({ isMet }, at) => !isMet && was[at]?.isMet)
  const push = readPush(spec, before, state, moved, locale)
  const say = (...parts: string[]) => parts.filter(Boolean).join(' ')
  const why = (rule: JudgedRule) => explainBreak(spec, plan, rule, locale)
  if (gained.length || lost.length)
    return say(
      push,
      gained.length === 1 && lost.length > 0
        ? fillText(TEXT.readGainedAlso[locale], {
            numbers: listNumbers(gained, locale),
          })
        : tellRules('readGained', gained, locale),
      tellRules('readLost', lost, locale, why),
    )

  const near = rules.filter((rule) => concerns(spec, rule, moved))
  const missing = near.filter(({ isMet }) => !isMet)
  const [first, second] = missing
  const changed = readChange(spec, plan, moved, locale)
  if (!first) return say(push, changed, tellRules('readStill', near, locale))
  const numbers = listNumbers(missing, locale)
  const { test } = first.rule
  if (test.kind === 'days' && test.needsRecord && !plan.isRecording)
    return say(push, changed, fillText(TEXT.readAnyDate[locale], { numbers }))
  if (second)
    return say(push, changed, tellRules('readMissing', missing, locale))
  return moved === 'record'
    ? say(
        changed,
        fillText(TEXT.readMissingAlso[locale], { numbers, why: why(first) }),
      )
    : say(push, tellRules('readMissing', missing, locale, why))
}

/** The drawing of one kind of data in words: what exists, and what is asked. */
export const describeTrack = (
  spec: Spec,
  track: Track,
  plan: Plan,
  locale: Locale,
): string => {
  const archive = dateOf(plan, track.id, 'archive')
  const gone = dateOf(plan, track.id, 'delete')
  const isArchived = track.archive !== undefined && archive !== NEVER
  const until = (stop: Stop, dated: string, forever: string) =>
    stop === NEVER
      ? forever
      : fillText(dated, { date: formatStop(stop, locale) })
  const life = [
    until(
      isArchived ? archive : gone,
      TEXT.drawnAtHand[locale],
      TEXT.drawnAtHandForever[locale],
    ),
    isArchived
      ? until(gone, TEXT.drawnArchive[locale], TEXT.drawnArchiveForever[locale])
      : '',
    gone === NEVER ? '' : TEXT.drawnGone[locale],
  ].filter(Boolean)
  const asks = judgeRules(spec, plan).flatMap(
    ({ rule: { test }, number, isMet }) => {
      if (test.kind !== 'days' || test.track !== track.id) return []
      const { min, max } = test
      const both = max === undefined ? TEXT.rangeFrom : TEXT.rangeBetween
      const range = min === undefined ? TEXT.rangeUpTo : both
      const ask =
        test.event === 'archive' ? TEXT.drawnArchiveRule : TEXT.drawnDeleteRule
      return [
        fillText(ask[locale], {
          number,
          range: fillText(range[locale], {
            min: formatStop(min ?? NEVER, locale),
            max: formatStop(max ?? NEVER, locale),
          }),
          state: TEXT[isMet ? 'met' : 'missing'][locale].toLowerCase(),
        }),
      ]
    },
  )
  const isEmpty = track.needsRecord && !plan.isRecording
  return [
    `${track.name[locale]}: ${isEmpty ? TEXT.drawnNothing[locale] : life.join('; ')}.`,
    ...asks,
  ].join(' ')
}

export const describeMap = (
  { places, routes, area }: Spec,
  plan: Plan,
  locale: Locale,
): string => {
  const place = places.find(({ id }) => id === plan.place)
  const route = routes.find(({ id }) => id === plan.route)
  const name = area.name[locale]
  const side = place?.area === area.id ? TEXT.inside : TEXT.outside
  const reach = {
    world: TEXT.drawnWorld,
    area: TEXT.drawnArea,
    place: TEXT.drawnSame,
  }[route ? reachOf(route) : 'place']
  return [
    fillText(TEXT.drawnStored[locale], {
      place: place?.name[locale] ?? '',
      side: fillText(side[locale], { area: name }),
    }),
    fillText(reach[locale], { area: name }),
  ].join(' ')
}
