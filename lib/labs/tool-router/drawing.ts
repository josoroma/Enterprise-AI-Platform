import type { Locale } from '@/lib/i18n/types'
import { pick } from '@/lib/i18n/utils'
import { clamp, round } from '@/lib/labs/numbers'
import type { Choices } from '@/lib/labs/rules'
import { wrapLines } from '@/lib/labs/text'
import { NO_TOOL, TOOL_ROUTER_TEXT } from '@/lib/labs/tool-router/constants'
import type { ToolRouterSpec } from '@/lib/labs/tool-router/schema'
import type {
  Board,
  CableShape,
  Frame,
  Point,
  ToolShape,
} from '@/lib/labs/tool-router/types'
import {
  mayAnswerAlone,
  routesNow,
  ruleNow,
  toolsNow,
} from '@/lib/labs/tool-router/utils'

const RULE = { top: 17, line: 15.5, bottom: 8 }
const HOOK_DROP = 13
const HEAD = 36
const TOOL_HEIGHT = { most: 50, alone: 28, gap: 3 }
/** The heading of the other agents' tools, as a share of one tool. */
const HEADING = 0.85
const LETTERS_A_BAR = 46
const MOST_BARS = 4

/** The most lines any version of the rule needs, so the drawing never jumps. */
const ruleLines = (
  { rule }: ToolRouterSpec,
  { rule: size }: Frame,
  locale: Locale,
): number =>
  Math.max(
    ...rule.versions.map(
      (version) =>
        ('code' in version
          ? wrapLines(version.code, size.codeLetters, 3)
          : wrapLines(pick(version.text, locale), size.letters, 3)
        ).length,
    ),
  )

/** A short description is a stub of a line, and a full one several lines. */
export const drawBars = (text: string | undefined): number[] => {
  const length = text?.length ?? 0
  const whole = Math.min(Math.floor(length / LETTERS_A_BAR), MOST_BARS)
  const rest = round((length % LETTERS_A_BAR) / LETTERS_A_BAR)
  return [
    ...Array<number>(whole).fill(1),
    ...(whole < MOST_BARS && rest > 0 ? [Math.max(rest, 0.15)] : []),
  ]
}

/**
 * The tools share the height of the messages. Many get thin, and that is part
 * of what the drawing says.
 */
export const placeTools = (
  tools: readonly Omit<ToolShape, 'y' | 'height'>[],
  top: number,
  height: number,
): { tools: ToolShape[]; foreignY: number | null } => {
  const own = tools.filter(({ isForeign }) => !isForeign)
  const foreign = tools.filter(({ isForeign }) => isForeign)
  const heading = foreign.length > 0 ? HEADING : 0
  const slot = height / Math.max(tools.length + heading, 1)
  return {
    tools: [...own, ...foreign].map((tool, index) => {
      const size = Math.min(
        tool.isAlone ? TOOL_HEIGHT.alone : TOOL_HEIGHT.most,
        slot - TOOL_HEIGHT.gap,
      )
      const before = index + (tool.isForeign ? heading : 0)
      return {
        ...tool,
        y: round(top + (before + 0.5) * slot - size / 2),
        height: round(size),
      }
    }),
    foreignY:
      foreign.length > 0
        ? round(top + (own.length + heading / 2) * slot)
        : null,
  }
}

const at = ({ x, y }: Point): string => `${round(x)} ${round(y)}`

/** A gentle S, cut in two halves where a cable over the hook has its bend. */
export const drawCable = (from: Point, to: Point): string => {
  const reach = (to.x - from.x) * 0.45
  const points: [Point, Point, Point, Point] = [
    from,
    { x: from.x + reach, y: from.y },
    { x: to.x - reach, y: to.y },
    to,
  ]
  const middle = (a: Point, b: Point): Point => ({
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2,
  })
  const [a, b, c] = [
    middle(points[0], points[1]),
    middle(points[1], points[2]),
    middle(points[2], points[3]),
  ]
  const [d, e] = [middle(a, b), middle(b, c)]
  return `M${at(from)}C${at(a)} ${at(d)} ${at(middle(d, e))}C${at(e)} ${at(c)} ${at(to)}`
}

/** The rule pulls the cable up over its hook before it comes down. */
export const pullCable = (from: Point, hook: Point, to: Point): string => {
  const left = (hook.x - from.x) * 0.62
  const right = (to.x - hook.x) * 0.62
  return `M${at(from)}C${at({ x: from.x + left, y: from.y })} ${at({ x: hook.x - left, y: hook.y })} ${at(hook)}C${at({ x: hook.x + right, y: hook.y })} ${at({ x: to.x - right, y: to.y })} ${at(to)}`
}

/** Where cables enter a tool: in the order they left, and never on its edge. */
const placeEnds = (
  targets: readonly string[],
  tools: readonly ToolShape[],
  x: number,
): (Point | undefined)[] =>
  targets.map((target, index) => {
    const tool = tools.find(({ id }) => id === target)
    if (!tool) return undefined
    const same = targets.flatMap((other, at) => (other === target ? [at] : []))
    const step = clamp((tool.height - 8) / Math.max(same.length - 1, 1), 0, 9)
    const place = same.indexOf(index) - (same.length - 1) / 2
    return { x, y: tool.y + tool.height / 2 + place * step }
  })

/** The whole drawing at one size, from what the reader has chosen. */
export const layOut = (
  spec: ToolRouterSpec,
  choices: Choices,
  frame: Frame,
  locale: Locale,
): Board => {
  const version = ruleNow(spec, choices)
  const isCode = 'code' in version
  const ruleHeight =
    RULE.top + ruleLines(spec, frame, locale) * RULE.line + RULE.bottom
  const hook = { x: frame.hook, y: ruleHeight + HOOK_DROP }
  const top = ruleHeight + HEAD
  const bodyHeight = spec.messages.length * frame.row
  const { tools, foreignY } = placeTools(
    [
      ...toolsNow(spec, choices).map(({ about, ...tool }) => ({
        ...tool,
        bars: drawBars(about && pick(about, locale)),
        isAlone: false,
      })),
      ...(mayAnswerAlone(spec, choices)
        ? [
            {
              id: NO_TOOL,
              name: pick(TOOL_ROUTER_TEXT.noTool, locale),
              letter: undefined,
              bars: [],
              isForeign: false,
              isAlone: true,
            },
          ]
        : []),
    ],
    top,
    bodyHeight,
  )
  const routes = routesNow(spec, choices)
  const ends = placeEnds(
    routes.map(({ to }) => to),
    tools,
    frame.tool.x,
  )
  const twins = routes.map(({ also }) => tools.find(({ id }) => id === also))
  const rows = spec.messages.map(({ text }, index) => ({
    y: round(top + (index + 0.5) * frame.row),
    lines: wrapLines(pick(text, locale), frame.text.letters, 3),
  }))
  return {
    frame,
    height: round(top + bodyHeight + 2),
    headY: ruleHeight + HEAD / 2 + 1,
    rule: {
      label: pick(spec.rule.label, locale),
      lines: isCode
        ? wrapLines(version.code, frame.rule.codeLetters, 3)
        : wrapLines(pick(version.text, locale), frame.rule.letters, 3),
      isCode,
      height: ruleHeight,
    },
    hook,
    rows,
    cables: routes.flatMap((route, index): CableShape[] => {
      const [row, end, twin] = [rows[index], ends[index], twins[index]]
      if (!row || !end) return []
      const from = { x: frame.disc.x + frame.disc.radius, y: row.y }
      return [
        {
          to: route.to,
          d: route.byRule ? pullCable(from, hook, end) : drawCable(from, end),
          end: { x: end.x, y: round(end.y) },
          twin: twin
            ? drawCable(from, {
                x: frame.tool.x,
                y: twin.y + twin.height / 2,
              })
            : null,
        },
      ]
    }),
    tools,
    foreignY,
  }
}
