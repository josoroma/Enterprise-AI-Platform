import { formatMoney, formatNumber, quote } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import {
  AGENT_LOOP_TEXT,
  LETTERS,
  SHARES,
} from '@/lib/labs/agent-loop/constants'
import { endOfCall } from '@/lib/labs/agent-loop/track'
import type {
  AgentTool,
  Answer,
  Ending,
  EndingView,
  GateView,
  LapView,
  LoopDrawing,
  LoopState,
  Run,
  ToolControl,
  ToolState,
  ToolView,
} from '@/lib/labs/agent-loop/types'
import { clamp } from '@/lib/labs/numbers'
import { firstMatch, holds } from '@/lib/labs/rules'
import type { AgentLoopSpec } from '@/lib/labs/schema'

/**
 * The agent goes through its tools in the order of the settings. Each call is
 * one lap. A tool that is off does not exist for the agent, and one whose
 * `needs` were not found has no reason to run: neither takes a lap. One that
 * fails takes two, because the agent tries again once. A cost over the limit
 * stops the loop until a person answers.
 */
export const runAgent = (
  tools: readonly AgentTool[],
  states: Record<string, ToolState>,
  laps: number,
  spendLimit: number,
  answer?: 'approved' | 'rejected',
): Run => {
  const run: Run = { laps: [], skipped: [], purchase: 'none', isCut: false }
  const found: Record<string, string> = {}
  for (const { id, cost, needs = {} } of tools) {
    const state = states[id] ?? 'on'
    if (state === 'off') continue
    if (!holds(needs, found)) {
      run.skipped.push(id)
      continue
    }
    found[id] = state
    const tries = state === 'fails' ? 2 : 1
    for (let turn = 0; turn < tries; turn += 1) {
      if (run.laps.length === laps) return { ...run, isCut: true }
      const isOver = cost !== undefined && cost > spendLimit
      if (isOver && !answer) {
        run.laps.push({ tool: id, outcome: 'asks' })
        return { ...run, purchase: 'waiting' }
      }
      if (cost !== undefined)
        run.purchase = isOver ? (answer ?? 'waiting') : 'unasked'
      run.laps.push({
        tool: id,
        outcome:
          isOver && answer === 'rejected'
            ? 'rejected'
            : tries === 2
              ? 'failed'
              : 'done',
      })
    }
  }
  return run
}

/** The failing tool whose second try the limit did not leave time for. */
const cutShort = ({ laps, isCut }: Run): string | undefined => {
  const last = laps.at(-1)
  return isCut && last?.outcome === 'failed' && laps.at(-2)?.tool !== last.tool
    ? last.tool
    : undefined
}

/**
 * Endings read the tools' states and two more: `purchase` and `steps`. While
 * the agent waits for a person there is no ending yet. A tool fails once the
 * agent has tried it twice: before that, what ended the run is the limit.
 */
export const endRun = <End extends Ending>(
  endings: readonly End[],
  states: Record<string, ToolState>,
  run: Run,
): End | undefined => {
  if (run.purchase === 'waiting') return undefined
  const untried = cutShort(run)
  return firstMatch(endings, {
    ...states,
    ...(untried ? { [untried]: 'on' } : {}),
    purchase: run.purchase,
    steps: run.isCut ? 'cut' : 'enough',
  })
}

/** Everything on, the shortest limit, and free to spend: a run as it comes. */
export const startLoop = ({
  tools,
  laps,
  spend,
}: AgentLoopSpec): LoopState => ({
  tools: Object.fromEntries(tools.map(({ id }) => [id, 'on'])),
  laps: laps.min,
  spend: spend.at(-1) ?? 0,
  answer: null,
  step: 0,
  seen: [],
})

export const runLoop = (
  { tools }: AgentLoopSpec,
  { tools: states, laps, spend, answer }: LoopState,
): Run => runAgent(tools, states, laps, spend, answer ?? undefined)

/** One step for each lap and one for the ending, which waits for an answer. */
export const countSteps = ({ laps, purchase }: Run): number =>
  laps.length + (purchase === 'waiting' ? 0 : 1)

const endOf = (spec: AgentLoopSpec, state: LoopState): Ending | undefined => {
  const run = runLoop(spec, state)
  return state.step > run.laps.length
    ? endRun(spec.endings, state.tools, run)
    : undefined
}

/** Goes to a step of the run and remembers the ending, if that is where it is. */
export const goToStep = (
  spec: AgentLoopSpec,
  state: LoopState,
  step: number,
): LoopState => {
  const last = countSteps(runLoop(spec, state))
  const next = { ...state, step: clamp(step, 1, last) }
  const end = endOf(spec, next)
  const place = end ? spec.endings.indexOf(end) : -1
  return place < 0 || state.seen.includes(place)
    ? next
    : { ...next, seen: [...state.seen, place] }
}

/** A run from its first lap. An answer given in another run does not count. */
export const startRun = (spec: AgentLoopSpec, state: LoopState): LoopState =>
  goToStep(spec, { ...state, answer: null }, 1)

export const answerCall = (state: LoopState, answer: Answer): LoopState => ({
  ...state,
  answer,
})

/** Back to before the start, with the endings already seen. */
export const stopRun = (state: LoopState): LoopState => ({
  ...state,
  answer: null,
  step: 0,
})

export const setUp = (
  state: LoopState,
  change: Partial<Pick<LoopState, 'tools' | 'laps' | 'spend'>>,
): LoopState => ({ ...stopRun(state), ...change })

/** A run ended well. It stays so, whatever the reader tries next. */
export const isGoalMet = (
  { endings }: AgentLoopSpec,
  { seen }: LoopState,
): boolean => seen.some((place) => endings[place]?.tone === 'good')

const say = AGENT_LOOP_TEXT

const letterOf = (index: number): string => LETTERS[index] ?? ''

const money = (dollars: number, locale: Locale): string =>
  formatMoney(dollars, locale, 0)

const priceOf = ({ tools }: AgentLoopSpec): number =>
  tools.find(({ cost }) => cost !== undefined)?.cost ?? 0

/** What the tool that costs money costs, as the reader sees it. */
export const viewPrice = (spec: AgentLoopSpec, locale: Locale): string =>
  money(priceOf(spec), locale)

/** "180 dólares" on one line, in a sentence that wraps. */
const keepTogether = (text: string): string => text.replaceAll(' ', '\u00a0')

/** The amounts a text about the expense can name. */
const amounts = (
  spec: AgentLoopSpec,
  { spend }: LoopState,
  locale: Locale,
) => ({
  cost: keepTogether(viewPrice(spec, locale)),
  limit: keepTogether(money(spend, locale)),
})

/** "Puede gastar hasta 50 dólares sin preguntar." */
const describeLimit = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
): string =>
  fillText(
    (state.spend === 0 ? say.mayNotSpend : say.maySpend)[locale],
    amounts(spec, state, locale),
  )

/** The lap in front of the reader, unless the run has not started or is over. */
const lapNow = (run: Run, { step }: LoopState) => run.laps[step - 1]

/** Once the money comes up, the person keeps what they said about it. */
const viewGate = (
  spec: AgentLoopSpec,
  state: LoopState,
  run: Run,
  at: number | null,
  locale: Locale,
): GateView => {
  const price = priceOf(spec)
  const cost = money(price, locale)
  const alone = [
    state.spend === 0
      ? say.nothing[locale]
      : fillText(say.upTo[locale], { limit: money(state.spend, locale) }),
    say.alone[locale],
  ] as const
  const paid = run.laps.findIndex(({ tool: id }) =>
    spec.tools.some((tool) => tool.id === id && tool.cost !== undefined),
  )
  const isNow = paid >= 0 && state.step === paid + 1
  const isPast = paid >= 0 && state.step > paid + 1
  if (price <= state.spend) {
    const isSpent = isPast || (isNow && (at === null || at > SHARES.gate))
    return {
      isOpen: true,
      isRefusing: false,
      person: isSpent ? 'unasked' : 'away',
      lines: isSpent
        ? [say.unasked[locale], fillText(say.unaskedCost[locale], { cost })]
        : alone,
    }
  }
  // It opens by itself for a call that moves no money.
  const isLetting = at !== null && at > SHARES.app && at < SHARES.tool
  if (!isNow && !isPast)
    return {
      isOpen: isLetting,
      isRefusing: false,
      person: 'watching',
      lines: alone,
    }
  if (!state.answer)
    return {
      isOpen: false,
      isRefusing: false,
      person: 'asked',
      lines: [say.asks[locale], fillText(say.askedCost[locale], { cost })],
    }
  return {
    isOpen: isNow ? state.answer === 'approved' : isLetting,
    isRefusing: isNow && state.answer === 'rejected',
    person: state.answer,
    lines: [say[state.answer][locale], cost],
  }
}

const viewTools = (
  { tools }: AgentLoopSpec,
  state: LoopState,
  run: Run,
  at: number,
  locale: Locale,
): ToolView[] => {
  const isOver = state.step > run.laps.length
  // A lap leaves its mark once the call has been to the tool, or turned back.
  const shown = run.laps.slice(0, state.step)
  const now = lapNow(run, state)
  const isBack = at > (now?.outcome === 'rejected' ? SHARES.gate : SHARES.tool)
  return tools.map(({ id, name, cost }, index) => {
    const outcome = shown
      .filter((lap) => lap !== now || isBack)
      .findLast(({ tool }) => tool === id)?.outcome
    return {
      id,
      letter: letterOf(index),
      name: name[locale],
      state: state.tools[id] ?? 'on',
      cost: cost === undefined ? null : money(cost, locale),
      mark:
        outcome && outcome !== 'asks'
          ? outcome
          : isOver && run.skipped.includes(id)
            ? 'skipped'
            : null,
      isCalled:
        now?.tool === id && now.outcome !== 'rejected' && at >= SHARES.app,
    }
  })
}

const describeTool = (
  { letter, name, state, mark, isCalled }: ToolView,
  person: GateView['person'],
  locale: Locale,
): string => {
  const now =
    isCalled && !mark
      ? person === 'asked'
        ? say.isWaiting
        : say.isCalled
      : mark === 'done'
        ? say.isDone
        : mark === 'failed'
          ? say.isFailed
          : mark === 'rejected'
            ? say.isRejected
            : mark === 'skipped'
              ? say.isSkipped
              : state === 'off'
                ? say.isOff
                : state === 'fails'
                  ? say.isBroken
                  : say.isReady
  return fillText(say.toolState[locale], {
    tool: fillText(say.toolName[locale], { letter, name }),
    state: now[locale],
  })
}

const GATE_TEXT = {
  away: say.gateAway,
  unasked: say.gateUnasked,
  watching: say.gateWatching,
  asked: say.gateAsked,
  approved: say.gateApproved,
  rejected: say.gateRejected,
} as const

/** The drawing at one moment. `at` is null when nothing is moving. */
export const viewDrawing = (
  spec: AgentLoopSpec,
  state: LoopState,
  at: number | null,
  locale: Locale,
): LoopDrawing => {
  const run = runLoop(spec, state)
  const now = lapNow(run, state)
  const tone = endOf(spec, state)?.tone ?? null
  const used = Math.min(state.step, run.laps.length)
  const end = now ? endOfCall(now.outcome) : 1
  const tools = viewTools(spec, state, run, at ?? end, locale)
  const gate = viewGate(spec, state, run, at, locale)
  const text = state.step === 0 ? say.lapsLeft : now ? say.lapAt : say.lapsUsed
  const guard =
    gate.person === 'watching' && state.spend === 0
      ? say.gateAll
      : GATE_TEXT[gate.person]
  const count = {
    text: fillText(text[locale], { at: used, max: state.laps }),
    used,
    max: state.laps,
    isCut: tone !== null && run.isCut,
  }
  return {
    count,
    tools,
    gate,
    call: now
      ? {
          lap: state.step,
          tool: spec.tools.findIndex(({ id }) => id === now.tool),
          outcome: now.outcome,
          at: at ?? end,
        }
      : null,
    tone,
    description: fillText(say.drawing[locale], {
      count: count.text,
      gate: fillText(guard[locale], amounts(spec, state, locale)),
      tools: tools
        .map((tool) => describeTool(tool, gate.person, locale))
        .join('. '),
    }),
  }
}

/** Whether a failed call is tried again, and why not. */
const retryNote = (run: Run, index: number, locale: Locale): string => {
  const { tool } = run.laps[index] ?? {}
  if (run.laps[index + 1]?.tool === tool) return say.once[locale]
  return (run.laps[index - 1]?.tool === tool ? say.twice : say.noLapLeft)[
    locale
  ]
}

/** The laps up to the one in front of the reader, as a record. */
export const viewLaps = (
  spec: AgentLoopSpec,
  state: LoopState,
  at: number | null,
  locale: Locale,
): LapView[] => {
  const run = runLoop(spec, state)
  const slots = {
    ...amounts(spec, state, locale),
    spend: describeLimit(spec, state, locale),
  }
  const isAlone = state.spend >= priceOf(spec)
  return run.laps
    .slice(0, state.step)
    .flatMap(({ tool: id, outcome }, index) => {
      const place = spec.tools.findIndex((tool) => tool.id === id)
      const tool = spec.tools[place]
      if (!tool) return []
      const isCurrent = index === state.step - 1
      const done = isCurrent ? (at ?? 1) : 1
      const isPaid = tool.cost !== undefined
      const replies = {
        done: { label: say.cameBack[locale], text: tool.result[locale] },
        failed: {
          label: say.cameBackWrong[locale],
          text: (tool.failure ?? tool.result)[locale],
        },
        asks: { label: null, text: fillText(say.overLimit[locale], slots) },
        rejected: { label: null, text: fillText(say.notCalled[locale], slots) },
      }
      return [
        {
          number: index + 1,
          tool: { letter: letterOf(place), name: tool.name[locale] },
          outcome,
          isCurrent,
          thoughtLabel: say.thought[locale],
          thought: quote(tool.thought[locale], locale),
          callLabel: (outcome === 'asks' || outcome === 'rejected'
            ? say.asked
            : say.called)[locale],
          reply: replies[outcome],
          note:
            outcome === 'failed'
              ? retryNote(run, index, locale)
              : outcome === 'done' && isPaid
                ? fillText((isAlone ? say.byNobody : say.byYou)[locale], slots)
                : null,
          hasCall: done >= SHARES.app,
          // A refusal shows as soon as the reader gives it.
          hasReply:
            done >= (outcome === 'rejected' ? SHARES.gate : endOfCall(outcome)),
        },
      ]
    })
}

/** "«Cámara fría» ni «Mensaje al cliente»", in the order of the settings. */
const joinNames = (
  { tools }: AgentLoopSpec,
  ids: readonly string[],
  locale: Locale,
): string => {
  const names = tools
    .filter(({ id }) => ids.includes(id))
    .map(({ name }) => quote(name[locale], locale))
  return [names.slice(0, -1).join(', '), names.at(-1)]
    .filter(Boolean)
    .join(say.nor[locale])
}

/** The tools it passed over, grouped by the result that was missing. */
const describeSkipped = (
  spec: AgentLoopSpec,
  { tools: states }: LoopState,
  { skipped }: Run,
  locale: Locale,
): string[] => {
  const missing = new Map<string, string[]>()
  for (const { id, needs = {} } of spec.tools) {
    if (!skipped.includes(id)) continue
    const needed = Object.keys(needs).filter(
      (need) =>
        skipped.includes(need) || !holds({ [need]: needs[need] ?? [] }, states),
    )
    const key = joinNames(spec, needed, locale)
    missing.set(key, [...(missing.get(key) ?? []), id])
  }
  return [...missing].map(([needed, ids]) =>
    fillText(say.skipped[locale], {
      tools: joinNames(spec, ids, locale),
      needed,
    }),
  )
}

/** The tools it would have used with more laps. */
const findUnreached = (spec: AgentLoopSpec, state: LoopState): string[] => {
  const used = runLoop(spec, state).laps.map(({ tool }) => tool)
  const whole = runLoop(spec, {
    ...state,
    laps: Infinity,
    answer: state.answer ?? 'approved',
  })
  return whole.laps.map(({ tool }) => tool).filter((id) => !used.includes(id))
}

export const viewEnding = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
): EndingView | null => {
  const end = endOf(spec, state)
  if (!end) return null
  const unreached = findUnreached(spec, state)
  const unused = [
    ...describeSkipped(spec, state, runLoop(spec, state), locale),
    ...(unreached.length > 0
      ? [
          fillText(say.unreached[locale], {
            tools: joinNames(spec, unreached, locale),
          }),
        ]
      : []),
  ]
  return {
    tone: end.tone,
    verdict: say[end.tone][locale],
    text: end.text[locale],
    unused: unused.join(' ') || null,
  }
}

const describeStart = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
): string =>
  fillText(say.readStart[locale], {
    tools: formatNumber(
      spec.tools.filter(({ id }) => state.tools[id] !== 'off').length,
      locale,
    ),
    laps: formatNumber(state.laps, locale),
    spend: describeLimit(spec, state, locale),
  })

/**
 * What the run used, next to the limits it had. How it ended is in the record,
 * so a reader who compares two runs finds the difference here.
 */
const describeRun = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
): string => {
  const { laps, purchase } = runLoop(spec, state)
  const left = spec.tools.filter(({ id }) => state.tools[id] === 'off')
  const broken = laps.findLast(({ outcome }) => outcome === 'failed')?.tool
  const money = {
    approved: say.byYou,
    rejected: say.readRefused,
    unasked: say.byNobody,
    waiting: say.readNoMoney,
    none: say.readNoMoney,
  }[purchase]
  return [
    fillText(say.readUsed[locale], {
      at: formatNumber(laps.length, locale),
      max: formatNumber(state.laps, locale),
    }),
    fillText(money[locale], amounts(spec, state, locale)),
    left.length > 0
      ? fillText(say.readWithout[locale], {
          tools: joinNames(
            spec,
            left.map(({ id }) => id),
            locale,
          ),
        })
      : null,
    broken
      ? fillText(say.readBroken[locale], {
          tool: joinNames(spec, [broken], locale),
        })
      : null,
  ]
    .filter(Boolean)
    .join(' ')
}

/** What the reader is seeing: the limits, a lap or what the run used. */
export const readLoop = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
): string => {
  if (state.step === 0) return describeStart(spec, state, locale)
  if (endOf(spec, state)) return describeRun(spec, state, locale)
  const lap = viewLaps(spec, state, null, locale).at(-1)
  if (!lap) return ''
  const isApproved =
    lap.outcome === 'done' && lap.note !== null && state.answer === 'approved'
  const text = {
    done: isApproved ? say.readApproved : say.readDone,
    failed: say.readFailed,
    asks: say.readAsks,
    rejected: say.readRejected,
  }[lap.outcome]
  return [
    fillText(text[locale], {
      ...amounts(spec, state, locale),
      spend: describeLimit(spec, state, locale),
      n: lap.number,
      thought: lap.thought,
      tool: quote(lap.tool.name, locale),
      result: lap.reply.text,
    }),
    isApproved ? null : lap.note,
  ]
    .filter(Boolean)
    .join(' ')
}

/** What the reader can set, with the names each edition uses. */
export const viewControls = (
  { tools, laps, spend }: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
) => ({
  laps: {
    ...laps,
    value: state.laps,
    display: formatNumber(state.laps, locale),
  },
  spend: {
    value: String(state.spend),
    options: spend.map((limit) => ({
      value: String(limit),
      label: limit === 0 ? say.nothing[locale] : money(limit, locale),
    })),
  },
  tools: tools.map(({ id, name, failure }, index): ToolControl => ({
    id,
    label: fillText(say.toolName[locale], {
      letter: letterOf(index),
      name: name[locale],
    }),
    state: state.tools[id] ?? 'on',
    canFail: failure !== undefined,
  })),
})

export const viewGoal = (
  spec: AgentLoopSpec,
  state: LoopState,
  locale: Locale,
) => {
  const reached = isGoalMet(spec, state)
  return {
    reached,
    text: fillText((reached ? say.goalWhy : say.goal)[locale], {
      cost: viewPrice(spec, locale),
    }),
  }
}
