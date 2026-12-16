import { clamp, round } from '@/lib/labs/numbers'
import { BATCH, LEGS, SHAPES } from '@/lib/labs/tool-checkpoint/constants'
import type {
  Counts,
  Dot,
  End,
  Fate,
  Frame,
  Happening,
  Look,
  Point,
  Rule,
  Setup,
  Shape,
  Step,
} from '@/lib/labs/tool-checkpoint/types'

/** Dots to a line in the box of the next tool. */
const TRAY_COLUMNS = 10

/** Where a dot sits inside its block, from the block's center. */
const seat = (
  { seats: { rows, along, across } }: Frame,
  index: number,
): { along: number; across: number } => {
  const ranks = BATCH / rows
  return {
    // The first ones lead, so their rank is the one farthest ahead.
    along: ((ranks - 1) / 2 - Math.floor(index / rows)) * along,
    across: ((index % rows) - (rows - 1) / 2) * across,
  }
}

/** A point of the road, from how far along it is and how far to the side. */
const onRoad = (frame: Frame, along: number, across: number): Point =>
  frame.isUpright
    ? [frame.start.center[0] + across, along]
    : [along, frame.start.center[1] + across]

const inBlock = (
  frame: Frame,
  [x, y]: Point,
  { along, across }: { along: number; across: number },
): Point =>
  frame.isUpright ? [x + across, y + along] : [x + along, y + across]

/** Where the dots of a box sit when they are all there. */
export const listSeats = (frame: Frame, center: Point): Point[] =>
  Array.from({ length: BATCH }, (_, index) =>
    inBlock(frame, center, seat(frame, index)),
  )

const look = (shape: Shape, tone: Look['tone']): Look => ({ shape, tone })

/**
 * The way of one conversation, with the moment it gets to each place. The
 * moments are the same at both sizes, so the counts are too.
 */
export const planDot = (
  frame: Frame,
  rule: Rule,
  { place, message }: Setup,
  fate: Fate,
  index: number,
  /** Its turn among the ones that go to the next tool, and how many do. */
  { turn, of }: { turn: number; of: number },
): Step[] => {
  const { before, after, tool, start, end, lane, tray, seats } = frame
  const mine = seat(frame, index)
  const home = inBlock(frame, start.center, mine)
  const cross = (along: number) => onRoad(frame, along, mine.across)
  const wait = (index / BATCH) * LEGS.leaving
  // A large dot would show through the wall if it stopped at its center line.
  const stop = cross(before.at - seats.radius - 5)
  const isGuard = rule.kind === 'guard'
  const open = look('disc', 'open')
  const done = look('disc', 'done')

  const steps: Step[] = [
    { at: 0, point: home, look: isGuard && !fate.isConcerned ? done : open },
    { at: wait, point: home, look: isGuard && !fate.isConcerned ? done : open },
  ]
  const go = (takes: number, point: Point, next: Look, happens?: Happening) => {
    steps.push({
      at: round((steps.at(-1)?.at ?? 0) + takes, 4),
      point,
      look: next,
      ...(happens && { happens }),
    })
  }
  const now = () => steps.at(-1)?.look ?? open

  /** To the tool that meets the rule. */
  const visit = () => {
    const lines = Math.ceil(of / TRAY_COLUMNS)
    const line = Math.floor(turn / TRAY_COLUMNS)
    const spot: Point = [
      tray.x +
        tray.width / 2 +
        ((turn % TRAY_COLUMNS) - (TRAY_COLUMNS - 1) / 2) * tray.pitch,
      tray.y + tray.height / 2 + (line - (lines - 1) / 2) * (tray.pitch - 0.25),
    ]
    const [out, into] = tray.link
    go(LEGS.aside / 3, out, now())
    go(LEGS.aside / 3, into, now())
    go(LEGS.aside / 3, spot, done)
  }
  /** Blocked: back to Claude by the lane. */
  const turnBack = (arriving: Look) => {
    go(LEGS.toGate, stop, open, 'blocked')
    go(LEGS.pause, stop, open)
    const [turnX, turnY] = lane.turn
    const door: Point = frame.isUpright ? [stop[0], turnY] : [turnX, stop[1]]
    go(LEGS.turn / 2, door, open)
    go(LEGS.turn, lane.turn, open)
    go(LEGS.back, lane.mouth, open)
    go(LEGS.enter, home, arriving)
  }
  const finish = () => {
    const isHarm = fate.end === 'harm'
    go(LEGS.toGate, cross(before.at), now())
    const middle = frame.isUpright
      ? tool.y + tool.height / 2
      : tool.x + tool.width / 2
    const seatAtEnd = inBlock(frame, end.center, mine)
    if (isGuard) {
      const result = isHarm ? look('disc', 'harm') : done
      go(LEGS.toTool, cross(middle), result, isHarm ? 'missed' : undefined)
      go(
        LEGS.toAfter,
        cross(after.at),
        result,
        isHarm && place === 'after' ? 'warned' : undefined,
      )
      go(LEGS.toEnd, seatAtEnd, result)
      return
    }
    const shape = SHAPES[fate.format] ?? 'disc'
    go(LEGS.toTool, cross(middle), look(shape, 'open'))
    const isChanged = place === 'after'
    go(
      LEGS.toAfter,
      cross(after.at),
      isChanged ? open : look(shape, 'open'),
      isChanged ? 'changed' : undefined,
    )
    go(
      LEGS.toEnd,
      seatAtEnd,
      look(isChanged ? 'disc' : shape, isHarm ? 'harm' : 'done'),
      isHarm ? 'missed' : undefined,
    )
  }
  const meetRule = () => {
    visit()
    if (rule.kind !== 'guard' || !rule.next.comesBack) return
    const [out, into] = tray.link
    go(LEGS.aside / 3, into, done)
    go(LEGS.aside / 3, out, done)
    go(LEGS.aside / 3, home, done)
    finish()
  }

  if (!isGuard || !fate.isConcerned) finish()
  else if (fate.follows) meetRule()
  else if (!fate.isBlocked) finish()
  else {
    turnBack(open)
    if (fate.end === 'stuck') {
      // It tries the same thing once more before it gives up.
      go(LEGS.pause, home, open)
      turnBack(look('disc', 'stuck'))
    } else {
      go(message === 'clear' ? LEGS.pause : 2 * LEGS.pause, home, open)
      meetRule()
    }
  }
  return steps
}

/** Whether a conversation goes to the tool that meets the rule. */
const visitsNext = (rule: Rule, { isConcerned, end }: Fate): boolean =>
  rule.kind === 'guard' && isConcerned && end === 'done'

export const planBatch = (
  frame: Frame,
  rule: Rule,
  setup: Setup,
  fates: readonly Fate[],
): Step[][] => {
  const visits = (some: readonly Fate[]) =>
    some.filter((fate) => visitsNext(rule, fate)).length
  const of = visits(fates)
  return fates.map((fate, index) =>
    planDot(frame, rule, setup, fate, index, {
      turn: visits(fates.slice(0, index)),
      of,
    }),
  )
}

/** How long the run takes, until the last dot rests. */
export const lengthOf = (plans: readonly (readonly Step[])[]): number =>
  Math.max(0, ...plans.map((steps) => steps.at(-1)?.at ?? 0))

/** Whether a conversation is over by a moment. */
export const isOver = (steps: readonly Step[], at: number | null): boolean =>
  at === null || (steps.at(-1)?.at ?? 0) <= at

/** Where a dot is at a moment. `null` is the end of the run. */
export const placeDot = (steps: readonly Step[], at: number | null): Dot => {
  const last = steps.at(-1)
  const passed = steps.findLastIndex((step) => at === null || step.at <= at)
  const from = steps[Math.max(0, passed)] ?? last
  if (!from || !last) throw new Error('A dot has a way')
  const to = steps[passed + 1]
  if (at === null || !to)
    return {
      x: round(from.point[0]),
      y: round(from.point[1]),
      look: from.look,
      isResting: true,
    }
  const share = clamp((at - from.at) / Math.max(to.at - from.at, 0.001), 0, 1)
  const between = (axis: 0 | 1) =>
    round(from.point[axis] + (to.point[axis] - from.point[axis]) * share)
  return { x: between(0), y: between(1), look: from.look, isResting: false }
}

/** What has happened by a moment, and how the dots that rest ended. */
export const countBy = (
  plans: readonly (readonly Step[])[],
  at: number | null,
): Counts => {
  const reached = (step: Step) => at === null || step.at <= at
  const happened = (happens: Happening) =>
    plans.filter((steps) =>
      steps.some((step) => step.happens === happens && reached(step)),
    ).length
  const ended = (end: End) =>
    plans.filter(
      (steps) => steps.at(-1)?.look.tone === end && isOver(steps, at),
    ).length
  return {
    blocked: happened('blocked'),
    changed: happened('changed'),
    done: ended('done'),
    harm: ended('harm'),
    stuck: ended('stuck'),
    missed: happened('missed'),
    warned: happened('warned'),
  }
}
