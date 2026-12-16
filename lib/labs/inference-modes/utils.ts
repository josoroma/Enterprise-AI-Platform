import { formatNumber, formatTime, lowerFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  CLOSER,
  INFERENCE_MODES_TEXT,
  MARK,
  MODE_TEXT,
  MODES,
  PART_TEXT,
  RULES,
  STRIP,
  WEDGES,
} from '@/lib/labs/inference-modes/constants'
import type {
  Bar,
  Closer,
  DayRow,
  DayState,
  DayView,
  Job,
  Limits,
  Mode,
  RequestMark,
  Run,
  Span,
  WaitPart,
} from '@/lib/labs/inference-modes/types'
import { round } from '@/lib/labs/numbers'
import type { InferenceModesSpec } from '@/lib/labs/schema'

// The lists below grow in place. A job can have 800 requests, and copying the
// list for each one would take longer than a phone has between two frames.
const joined = (spans: readonly Span[]): Span[] => {
  const all: Span[] = []
  for (const { from, to } of spans) {
    const last = all.at(-1)
    if (last && from <= last.to) last.to = Math.max(last.to, to)
    else all.push({ from, to })
  }
  return all
}

const total = (spans: readonly Span[]) =>
  spans.reduce((sum, { from, to }) => sum + to - from, 0)

/** One request after another. Each starts when it arrives or the last one ends. */
const line = (
  starts: readonly number[],
  seconds: number,
  opens = 0,
): Span[] => {
  const all: Span[] = []
  for (const at of starts) {
    const from = Math.max(at, opens, all.at(-1)?.to ?? 0)
    all.push({ from, to: from + seconds })
  }
  return all
}

/** A day before it is judged: when each answer is ready, and the machine. */
type Schedule = Pick<Run, 'on' | 'work' | 'starts' | 'cost'> & {
  done: number[]
}

const schedule: Record<
  Mode,
  (arrivals: readonly number[], seconds: number) => Schedule
> = {
  'real-time': (arrivals, seconds) => {
    const work = line(arrivals, seconds)
    return {
      done: work.map(({ to }) => to),
      on: [{ from: 0, to: RULES.day }],
      work: joined(work),
      starts: [],
      cost: RULES.day,
    }
  },
  serverless: (arrivals, seconds) => {
    const work = arrivals.map((at, index) => {
      const before = arrivals[index - 1]
      const isCold =
        before === undefined || at - (before + seconds) > RULES.quiet
      const ready = at + (isCold ? RULES.coldStart : 0)
      return { from: at, ready, to: ready + seconds }
    })
    return {
      done: work.map(({ to }) => to),
      on: joined(work),
      work: joined(work.map(({ ready, to }) => ({ from: ready, to }))),
      starts: work
        .filter(({ from, ready }) => ready > from)
        .map(({ from, ready }) => ({ from, to: ready })),
      cost: total(work) * RULES.serverlessPrice,
    }
  },
  asynchronous: (arrivals, seconds) => {
    const work: (Span & { on: number; isFirst: boolean })[] = []
    for (const at of arrivals) {
      const last = work.at(-1)
      const isOn = last !== undefined && at <= last.to + RULES.quiet
      const from = isOn ? Math.max(at, last.to) : at + RULES.machineStart
      work.push({
        on: isOn ? last.to : at,
        from,
        to: from + seconds,
        isFirst: !isOn,
      })
    }
    const on = joined(
      work.map((span) => ({ from: span.on, to: span.to + RULES.quiet })),
    )
    return {
      done: work.map(({ to }) => to),
      on,
      work: joined(work),
      starts: work
        .filter(({ isFirst }) => isFirst)
        .map((span) => ({ from: span.on, to: span.from })),
      cost: total(on),
    }
  },
  batch: (arrivals, seconds) => {
    const opens = arrivals.at(-1) ?? 0
    const ready = opens + RULES.machineStart
    const work = line(
      arrivals.map(() => opens),
      seconds,
      ready,
    )
    // Nobody gets an answer until the whole set is done.
    const end = work.at(-1)?.to ?? opens
    const on = [{ from: opens, to: end }]
    return {
      done: arrivals.map(() => end),
      on,
      work: joined(work),
      starts: [{ from: opens, to: ready }],
      cost: total(on),
    }
  },
}

/** What happens between the arrival of a request and its answer. */
const splitWait = ({ from, to }: Span, starts: readonly Span[]): WaitPart[] => {
  const during = starts
    .map((start) => ({
      from: Math.max(start.from, from),
      to: Math.min(start.to, to),
    }))
    .filter((start) => start.to > start.from)
  const rest = during[0] ? during[0].from - from : 0
  const start = total(during)
  const parts: WaitPart[] = [
    { kind: 'rest', seconds: rest },
    { kind: 'start', seconds: start },
    { kind: 'work', seconds: to - from - rest - start },
  ]
  return parts.filter(({ seconds }) => seconds > 0)
}

/** A day of one job, answered in one way. */
export const runDay = (job: Job, mode: Mode, limits: Limits): Run => {
  const arrivals = job.arrivals.map((minute) => minute * 60)
  const { done, on, work, starts, cost } = schedule[mode](arrivals, job.seconds)
  const waits = done.map((at, index) => at - (arrivals[index] ?? at))
  const wait = Math.max(...waits)
  // Equal waits differ in their last decimals, depending on the hour.
  const slowest = waits.findIndex((seconds) => seconds > wait - 1e-6)
  const arrives = arrivals[slowest] ?? 0
  const limit = limits[mode]
  const isTooBig =
    limit !== undefined &&
    (job.megabytes > limit.megabytes || job.seconds > limit.seconds)
  return {
    mode,
    verdict: isTooBig ? 'too-big' : wait > job.patience ? 'too-late' : 'works',
    wait,
    slowest: {
      arrives,
      parts: splitWait({ from: arrives, to: arrives + wait }, starts),
    },
    on,
    work,
    starts,
    cost,
  }
}

/** The way that arrives in time and costs least, when only one does. */
export const bestMode = (job: Job, limits: Limits): Mode | undefined => {
  const works = MODES.map((mode) => runDay(job, mode, limits)).filter(
    ({ verdict }) => verdict === 'works',
  )
  const low = Math.min(...works.map(({ cost }) => cost))
  const best = works.filter(({ cost }) => cost === low)
  return best.length === 1 ? best[0]?.mode : undefined
}

export const startDay = ({ jobs }: InferenceModesSpec): DayState => ({
  jobId: jobs[0]?.id ?? '',
  tried: {},
  isSweeping: false,
})

/** Going back to a job shows the way last tried, without running its day. */
export const chooseJob = (state: DayState, jobId: string): DayState => ({
  ...state,
  jobId,
  isSweeping: false,
})

export const chooseMode = (state: DayState, mode: Mode): DayState => ({
  ...state,
  tried: {
    ...state.tried,
    [state.jobId]: [
      ...(state.tried[state.jobId] ?? []).filter((item) => item !== mode),
      mode,
    ],
  },
  isSweeping: true,
})

/** Where a moment falls on a strip of the day. */
export const placeTime = (seconds: number): number =>
  (seconds / RULES.day) * STRIP.width

/** The middle of the mark of a request, from its share of the day. */
export const placeRequest = (share: number): number =>
  Math.min(share * STRIP.width, STRIP.width - STRIP.mark) + STRIP.mark / 2

/** Groups what happens in the same quarter of an hour. */
const bySlot = <Item>(
  items: readonly Item[],
  timeOf: (item: Item) => number,
): Item[][] => [
  ...items
    .reduce<Map<number, Item[]>>((slots, item) => {
      const slot = Math.floor(timeOf(item) / STRIP.slot)
      return slots.set(slot, [...(slots.get(slot) ?? []), item])
    }, new Map())
    .values(),
]

/** The requests of a day, with a taller mark where several come together. */
export const drawRequests = (arrivals: readonly number[]): RequestMark[] =>
  bySlot(
    arrivals.map((minute) => minute * 60),
    (at) => at,
  ).map((slot) => ({
    x: Math.min(placeTime(slot[0] ?? 0), STRIP.width - STRIP.mark),
    height:
      MARK.low +
      (MARK.high - MARK.low) *
        Math.min((slot.length - 1) / (MARK.requests - 1), 1),
  }))

/** When the machine is on, or at work. What goes past midnight is cut there. */
export const drawMachine = (
  spans: readonly Span[],
  low: number = STRIP.minBar,
): Bar[] => {
  const isBlinking = spans.length > STRIP.maxBars
  const stretches = isBlinking
    ? bySlot(spans, ({ from }) => from).map((slot) => {
        const from = slot[0]?.from ?? 0
        return { from, to: from + total(slot) }
      })
    : spans
  return stretches.map(({ from, to }) => {
    const width = Math.max(
      placeTime(Math.min(to, RULES.day) - from),
      isBlinking ? STRIP.blink : low,
    )
    return { x: Math.min(placeTime(from), STRIP.width - width), width }
  })
}

/** The shape that opens one moment of the day into the closer look. */
export const wedgePath = (
  arrivesAt: number | null,
  layout: keyof typeof WEDGES,
): string => {
  const { width, height, from, track } = WEDGES[layout]
  const at = from + (arrivesAt ?? 0.5) * track
  // Its ends stay clear of the round corners of the box below.
  return `M${at} 0L${width - 16} ${height}L16 ${height}Z`
}

/** The bar of one part of the wait, from its shares of the whole bar. */
export const placePart = ({ from, to }: Span, width: number): Bar => ({
  x: from * width,
  width: Math.max((to - from) * width, CLOSER.minPart),
})

/**
 * The words of the limit start at its line or end at it, on the side with more
 * room. The inset is how far that is from the edge, from 0 to 1.
 */
export const placeLimit = (
  limitAt: number,
): { side: 'left' | 'right'; inset: number } =>
  limitAt > 0.5
    ? { side: 'right', inset: 1 - limitAt }
    : { side: 'left', inset: limitAt }

/** A phone breaks lines often, and a number alone at the end of one is lost. */
const keepTogether = (measure: string): string =>
  measure.replaceAll(' ', '\u00a0')

/** A length of time as one would say it: "5.4 segundos", "4 horas y 25 minutos". */
export const sayDuration = (seconds: number, locale: Locale): string => {
  const say = (value: number, unit: 'second' | 'minute' | 'hour') =>
    keepTogether(formatTime(value, unit, locale))
  if (seconds < 120) return say(round(seconds, 1), 'second')
  const all = Math.round(seconds / 60)
  const hours = say(Math.floor(all / 60), 'hour')
  const minutes = say(all % 60, 'minute')
  if (all < 60) return minutes
  if (all % 60 === 0) return hours
  return fillText(INFERENCE_MODES_TEXT.hoursAndMinutes[locale], {
    hours,
    minutes,
  })
}

/** A time of the day: 570 minutes are "9:30". */
export const sayClock = (minutes: number): string =>
  `${Math.floor(minutes / 60)}:${String(minutes % 60).padStart(2, '0')}`

const saySize = (megabytes: number, locale: Locale): string =>
  keepTogether(
    fillText(INFERENCE_MODES_TEXT.megabytes[locale], {
      size: formatNumber(
        megabytes,
        locale,
        Number.isInteger(megabytes) ? 0 : 2,
      ),
    }),
  )

const sayVerdict = (
  { verdict }: Run,
  isBest: boolean,
  locale: Locale,
): DayRow['verdict'] => {
  const key = isBest
    ? 'best'
    : ({ works: 'works', 'too-late': 'late', 'too-big': 'big' } as const)[
        verdict
      ]
  return {
    text: INFERENCE_MODES_TEXT[key][locale],
    isGood: verdict === 'works',
  }
}

/** Which of the readings fits how the day went. */
const pickReading = (job: Job, run: Run, limits: Limits, isBest: boolean) => {
  if (run.verdict === 'too-big') return 'readBig'
  if (run.verdict === 'too-late') return 'readLate'
  if (isBest)
    return MODES.every(
      (mode) =>
        mode === run.mode || runDay(job, mode, limits).verdict !== 'works',
    )
      ? 'readOnly'
      : 'readBest'
  // Serverless answers several requests at once, so it is on for less time than
  // it charges. A queue keeps its machine on after the work, and that costs too.
  if (run.mode === 'serverless') return 'readTriple'
  return run.mode === 'asynchronous' ? 'readQueue' : 'readWorks'
}

const readRun = (
  job: Job,
  run: Run,
  limits: Limits,
  isBest: boolean,
  locale: Locale,
): string => {
  const say = (seconds: number) => sayDuration(seconds, locale)
  const { megabytes = 0, seconds = 0 } = limits[run.mode] ?? {}
  const on = total(run.on)
  const work = total(run.work)
  const start = total(run.starts)
  return fillText(
    INFERENCE_MODES_TEXT[pickReading(job, run, limits, isBest)][locale],
    {
      why: job.why[locale],
      wait: say(run.wait),
      patience: say(job.patience),
      on: say(on),
      work: say(work),
      start: say(start),
      idle: say(on - work - start),
      used: say(run.cost / RULES.serverlessPrice),
      size: saySize(job.megabytes, locale),
      time: say(job.seconds),
      limitSize: saySize(megabytes, locale),
      limitTime: say(seconds),
    },
  )
}

/** Places a value and its limit on the same bar, from 0 to 1. */
const compare = (value: number, limit: number) => {
  const scale = CLOSER.reach / Math.max(value, limit)
  return { scale, limitAt: limit * scale, isOver: value > limit }
}

/**
 * The measure that decides, next to the most that is accepted: the longest wait
 * or, when the requests are turned away, the size or the time they go over.
 */
const lookCloser = (
  job: Job,
  run: Run | null,
  limits: Limits,
  locale: Locale,
): Closer => {
  const accepts = (limit: string) =>
    fillText(INFERENCE_MODES_TEXT.accepts[locale], { limit })
  const patience = sayDuration(job.patience, locale)
  const { wait: title } = INFERENCE_MODES_TEXT
  if (!run)
    return {
      title: title[locale],
      value: null,
      isOver: false,
      limit: accepts(patience),
      limitAt: CLOSER.reach,
      parts: [],
      arrivesAt: null,
      description: fillText(INFERENCE_MODES_TEXT.startPicture[locale], {
        patience,
      }),
    }

  const mode = MODE_TEXT[run.mode][locale]
  const limit = limits[run.mode]
  if (run.verdict === 'too-big' && limit) {
    const isHeavy = job.megabytes > limit.megabytes
    const measure = isHeavy
      ? { title: INFERENCE_MODES_TEXT.size, say: saySize }
      : { title: INFERENCE_MODES_TEXT.effort, say: sayDuration }
    const size = isHeavy ? job.megabytes : job.seconds
    const most = isHeavy ? limit.megabytes : limit.seconds
    const { scale, ...place } = compare(size, most)
    const value = measure.say(size, locale)
    return {
      ...place,
      title: measure.title[locale],
      value,
      limit: accepts(measure.say(most, locale)),
      parts: [{ kind: 'work', from: 0, to: size * scale, text: null }],
      arrivesAt: run.slowest.arrives / RULES.day,
      description: fillText(INFERENCE_MODES_TEXT.refusedPicture[locale], {
        mode,
        title: measure.title[locale],
        value,
        limit: measure.say(most, locale),
      }),
    }
  }

  const { scale, ...place } = compare(run.wait, job.patience)
  const value = sayDuration(run.wait, locale)
  const ends = run.slowest.parts.map((_, index, all) =>
    all.slice(0, index + 1).reduce((sum, { seconds }) => sum + seconds, 0),
  )
  const at = sayClock(run.slowest.arrives / 60)
  return {
    ...place,
    title: fillText(INFERENCE_MODES_TEXT.waitFrom[locale], { at }),
    value,
    limit: accepts(patience),
    parts: run.slowest.parts.map(({ kind, seconds }, index) => ({
      kind,
      from: (ends[index - 1] ?? 0) * scale,
      to: (ends[index] ?? 0) * scale,
      text: fillText(PART_TEXT[kind][locale], {
        time: sayDuration(seconds, locale),
      }),
    })),
    arrivesAt: run.slowest.arrives / RULES.day,
    description: fillText(INFERENCE_MODES_TEXT.dayPicture[locale], {
      mode,
      times: formatNumber(run.on.length, locale),
      on: sayDuration(total(run.on), locale),
      work: sayDuration(total(run.work), locale),
      at,
      wait: value,
      patience,
    }),
  }
}

const drawRow = (
  job: Job,
  mode: Mode,
  limits: Limits,
  { tried, best }: { tried: readonly Mode[]; best: Mode | undefined },
  locale: Locale,
): DayRow => {
  const row = {
    mode,
    label: MODE_TEXT[mode][locale],
    isSelected: tried.at(-1) === mode,
  }
  if (!tried.includes(mode))
    return {
      ...row,
      bars: [],
      work: [],
      refused: [],
      isTried: false,
      cost: null,
      verdict: null,
    }
  const run = runDay(job, mode, limits)
  const isRefused = run.verdict === 'too-big'
  return {
    ...row,
    bars: isRefused ? [] : drawMachine(run.on),
    work: isRefused ? [] : drawMachine(run.work, STRIP.minWork),
    refused: isRefused
      ? drawRequests(job.arrivals).map(({ x }) => x + STRIP.mark / 2)
      : [],
    isTried: true,
    cost: isRefused ? null : formatNumber(run.cost / 60, locale),
    verdict: sayVerdict(run, best === mode, locale),
  }
}

/** A job and its best way, in a sentence: "El pedido de la noche: por lotes." */
const sayPair = (job: Job, best: Mode, locale: Locale): string =>
  fillText(INFERENCE_MODES_TEXT.pair[locale], {
    job: job.label[locale],
    mode: lowerFirst(MODE_TEXT[best][locale], locale),
  })

export const viewDay = (
  { jobs, limits }: InferenceModesSpec,
  state: DayState,
  locale: Locale,
): DayView => {
  const job = jobs.find(({ id }) => id === state.jobId) ?? jobs[0]
  if (!job) throw new Error('The lab has no jobs')
  const solutions = jobs.map((item) => {
    const best = bestMode(item, limits)
    const isDone =
      best !== undefined && (state.tried[item.id] ?? []).includes(best)
    return { job: item, best, isDone }
  })
  const best = solutions.find((item) => item.job === job)?.best
  const tried = state.tried[job.id] ?? []
  const selected = tried.at(-1) ?? null
  const run = selected ? runDay(job, selected, limits) : null
  const count = formatNumber(job.arrivals.length, locale)
  const reached = solutions.every(({ isDone }) => isDone)
  return {
    cases: solutions.map(({ job: { id, label, text }, isDone }) => ({
      id,
      text: `${label[locale]}. ${text[locale]}.`,
      isDone,
    })),
    requests: {
      label: fillText(INFERENCE_MODES_TEXT.requests[locale], { count }),
      description: fillText(INFERENCE_MODES_TEXT.requestsPicture[locale], {
        count,
        first: sayClock(job.arrivals[0] ?? 0),
        last: sayClock(job.arrivals.at(-1) ?? 0),
      }),
      marks: drawRequests(job.arrivals),
    },
    rows: MODES.map((mode) =>
      drawRow(job, mode, limits, { tried, best }, locale),
    ),
    selected,
    closer: lookCloser(job, run, limits, locale),
    reading: run
      ? readRun(job, run, limits, best === run.mode, locale)
      : fillText(INFERENCE_MODES_TEXT.start[locale], { count }),
    goal: {
      reached,
      text: reached
        ? fillText(INFERENCE_MODES_TEXT.goalReached[locale], {
            pairs: solutions
              .map((item) =>
                item.best ? sayPair(item.job, item.best, locale) : '',
              )
              .join(' '),
          })
        : INFERENCE_MODES_TEXT.goal[locale],
    },
  }
}
