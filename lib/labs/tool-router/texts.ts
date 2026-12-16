import { formatList, upperFirst } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import type { Choices } from '@/lib/labs/rules'
import {
  FATES,
  KIND_TEXT,
  NO_TOOL,
  TOOL_ROUTER_TEXT,
} from '@/lib/labs/tool-router/constants'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'
import type {
  Fate,
  MessageView,
  Move,
  RouterState,
  SheetRow,
  TextPiece,
} from '@/lib/labs/tool-router/types'
import {
  countFate,
  countTrips,
  movesOf,
  routeOf,
  routesNow,
  ruleNow,
  toolsNow,
} from '@/lib/labs/tool-router/utils'

type Say = keyof typeof TOOL_ROUTER_TEXT

/** A sentence about messages or steps, whichever this lab has. */
export const say = (
  key: Say,
  { kind }: ToolRouterSpec,
  locale: Locale,
  values: Record<string, string | number> = {},
): string => {
  const { one, many, each, a } = KIND_TEXT[kind]
  return fillText(pick(TOOL_ROUTER_TEXT[key], locale), {
    one: one[locale],
    many: many[locale],
    each: each[locale],
    a: a[locale],
    One: upperFirst(one[locale], locale),
    Many: upperFirst(many[locale], locale),
    ...values,
  }).trim()
}

/** Names such as `search_catalog` are code, and so are the words a lab lists. */
export const splitCode = (
  text: string,
  codeWords: readonly string[] = [],
): TextPiece[] => {
  const names = [
    '[a-z]+(?:_[a-z]+)+',
    ...codeWords.map((word) => `\\b${word}\\b`),
  ]
  return text
    .split(new RegExp(`(${names.join('|')})`))
    .map((piece, index) => ({ text: piece, isCode: index % 2 === 1 }))
    .filter(({ text }) => text !== '')
}

const nameTool = (
  spec: ToolRouterSpec,
  choices: Choices,
  id: string,
): string | null =>
  id === NO_TOOL
    ? null
    : (toolsNow(spec, choices).find((tool) => tool.id === id)?.name ?? null)

/** Each message as a button: what it says, where it goes and how that ends. */
export const viewMessages = (
  spec: ToolRouterSpec,
  { choices, picked }: RouterState,
  locale: Locale,
): MessageView[] =>
  spec.messages.map((message, index) => {
    const { to, fate, byRule } = routeOf(message, choices)
    const tool = nameTool(spec, choices, to)
    return {
      name: say(tool === null ? 'messageAlone' : 'message', spec, locale, {
        n: index + 1,
        text: endSentence(pick(message.text, locale)),
        tool: tool ?? '',
        fate: pick(TOOL_ROUTER_TEXT[fate], locale),
      }),
      fate,
      byRule: byRule ?? false,
      isPicked: index === picked,
    }
  })

const endSentence = (text: string): string =>
  /[.?!]$/.test(text) ? text : `${text}.`

/** The message that is open: where it went and why. */
export const viewAnswer = (
  spec: ToolRouterSpec,
  { choices, picked }: RouterState,
  locale: Locale,
) => {
  const message = spec.messages[picked]
  if (!message) return null
  const { to, fate, why } = routeOf(message, choices)
  const tool = nameTool(spec, choices, to)
  return {
    number: picked + 1,
    text: pick(message.text, locale),
    went: say(tool === null ? 'wentNowhere' : 'went', spec, locale, {
      n: picked + 1,
      tool: tool ?? '',
    }),
    fate,
    verdict: pick(TOOL_ROUTER_TEXT[fate], locale),
    why: pick(why, locale),
  }
}

const listMoves = (
  moves: readonly Move[],
  move: Exclude<Move, 'same'>,
  spec: ToolRouterSpec,
  locale: Locale,
): string[] => {
  const numbers = moves.flatMap((found, index) =>
    found === move ? [String(index + 1)] : [],
  )
  if (numbers.length === 0) return []
  const key = numbers.length === 1 ? move : (`${move}Many` as const)
  return [say(key, spec, locale, { list: formatList(numbers, locale) })]
}

/** What the last change did, or why it did nothing. */
export const describeChange = (
  spec: ToolRouterSpec,
  state: RouterState,
  locale: Locale,
): string | null => {
  if (!state.last) return null
  const { control } = state.last
  const moves = movesOf(spec, state)
  const told = (['better', 'worse', 'moved'] as const).flatMap((move) =>
    listMoves(moves, move, spec, locale),
  )
  if (told.length > 0) return told.join(' ')
  const idle = spec.controls.find(({ id }) => id === control)?.idle
  return say('idle', spec, locale, { why: idle ? pick(idle, locale) : '' })
}

/** How many end in each way, only the ways this lab has. */
export const viewTallies = (
  spec: ToolRouterSpec,
  choices: Choices,
  locale: Locale,
) => {
  const routes = routesNow(spec, choices)
  const used = new Set(
    spec.messages.flatMap((message) => message.routes.map(({ fate }) => fate)),
  )
  return {
    fates: FATES.filter((fate) => used.has(fate)).map((fate) => ({
      fate,
      text: say('tally', spec, locale, {
        count: countFate(routes, fate),
        fate: pick(TOOL_ROUTER_TEXT[fate], locale),
      }),
    })),
    trips: spec.trips
      ? say('trips', spec, locale, {
          label: pick(spec.trips.label, locale),
          count: countTrips(spec, routes),
        })
      : null,
  }
}

const LEFT = {
  wrong: 'leftWrong',
  chance: 'leftChance',
  slow: 'leftSlow',
} as const satisfies Record<Exclude<Fate, 'right'>, Say>

/** The whole picture: how many arrive and which ones are still to fix. */
export const describeState = (
  spec: ToolRouterSpec,
  { choices }: RouterState,
  locale: Locale,
): string => {
  const routes = routesNow(spec, choices)
  const all = routes.length
  const count = countFate(routes, 'right')
  const key =
    count === all
      ? 'totalAll'
      : count === 0
        ? 'totalNone'
        : count === 1
          ? 'totalOne'
          : 'total'
  return [
    say(key, spec, locale, { count, all }),
    ...(['wrong', 'chance', 'slow'] as const).flatMap((fate) => {
      const numbers = routes.flatMap((route, index) =>
        route.fate === fate ? [String(index + 1)] : [],
      )
      return numbers.length > 0
        ? [say(LEFT[fate], spec, locale, { list: formatList(numbers, locale) })]
        : []
    }),
  ].join(' ')
}

/** The rule and the definitions, word for word as Claude gets them now. */
export const viewSheet = (
  spec: ToolRouterSpec,
  { choices, last }: RouterState,
  locale: Locale,
): { rows: SheetRow[]; others: string[] } => {
  const listRows = (now: Choices): Omit<SheetRow, 'isNew'>[] => {
    const rule = ruleNow(spec, now)
    const isCode = 'code' in rule
    const label = pick(spec.rule.label, locale)
    return [
      {
        id: '',
        letter: undefined,
        name: label,
        isCodeName: label.includes('_'),
        text: isCode ? rule.code : pick(rule.text, locale),
        isCodeText: isCode,
      },
      ...toolsNow(spec, now).flatMap(({ id, letter, name, about }) =>
        about
          ? [
              {
                id,
                letter,
                name,
                isCodeName: true,
                text: pick(about, locale),
                isCodeText: false,
              },
            ]
          : [],
      ),
    ]
  }
  const before = listRows(last?.before ?? choices)
  return {
    rows: listRows(choices).map((row) => {
      const old = before.find(({ id }) => id === row.id)
      return { ...row, isNew: old?.name !== row.name || old.text !== row.text }
    }),
    others: toolsNow(spec, choices).flatMap(({ about, name }) =>
      about ? [] : [name],
    ),
  }
}

/** The drawing in words. Each message says its own part. */
export const describeDrawing = (
  spec: ToolRouterSpec,
  { choices }: RouterState,
  locale: Locale,
): string => {
  const rule = ruleNow(spec, choices)
  return say('drawing', spec, locale, {
    rule: say('ruleNow', spec, locale, {
      label: pick(spec.rule.label, locale),
      text: ('code' in rule ? rule.code : pick(rule.text, locale)).replace(
        /\.$/,
        '',
      ),
    }),
    tools: formatList(
      toolsNow(spec, choices).map(({ name }) => name),
      locale,
    ),
  })
}
