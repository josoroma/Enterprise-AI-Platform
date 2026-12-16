import { SECONDS } from '@/lib/labs/code-explorer/constants'
import type { CodeExplorerSpec } from '@/lib/labs/code-explorer/schema'
import type {
  Bar,
  Drawing,
  ExplorerState,
  Frame,
  LineLook,
  Row,
} from '@/lib/labs/code-explorer/types'
import {
  callersSeen,
  costOfAll,
  namesOf,
  stepAt,
} from '@/lib/labs/code-explorer/utils'
import { clamp, round } from '@/lib/labs/numbers'

/** The root folder is the same for every file, so rows leave it out. */
const ROOT = 'src/'

/** A line this long fills the height of its page. */
const LONG_LINE = 52

/** A call that brought little still shows in the context. */
const SLIVER = 1.5

const folderOf = (path: string) => path.slice(0, path.lastIndexOf('/') + 1)

/** A box whose corners move one by one, so a box can turn into another. */
export const boxPath = (
  x: number,
  y: number,
  width: number,
  height: number,
): string => {
  const [left, top, right, bottom] = [x, y, x + width, y + height].map(
    (value) => round(value),
  )
  return `M${left} ${top}L${right} ${top}L${right} ${bottom}L${left} ${bottom}Z`
}

/** Check or cross, for the files the current step is about. */
const markFiles = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
): { right: readonly string[]; wrong: readonly string[] } => {
  const step = stepAt(spec, state.step)
  const { outcome, isSolved } = state
  const missing = outcome?.kind === 'missing' ? outcome.files : []
  if (step?.kind === 'calls')
    return { right: callersSeen(state, step), wrong: missing }
  if (step?.kind === 'names')
    return {
      right: namesOf(spec.files, step).filter((path) =>
        state.names.includes(path),
      ),
      wrong: [],
    }
  return {
    right: step && isSolved ? [step.file] : [],
    wrong: Object.keys(state.clash),
  }
}

/** Whether the last call went through the names, the lines, or one file. */
const reachOf = ({ call }: ExplorerState) => {
  if (!call || call.found.length === 0) return 'none'
  if (call.tool === 'glob') return 'names'
  if (call.tool === 'grep') return 'lines'
  return call.found.length > 1 ? 'files' : 'none'
}

export const drawExplorer = (
  spec: CodeExplorerSpec,
  state: ExplorerState,
  frame: Frame,
): Drawing => {
  const { strip, meter } = frame
  const marks = markFiles(spec, state)
  const reach = reachOf(state)
  const isEdit = state.call?.tool === 'edit'
  const newNames = isEdit
    ? []
    : (state.call?.found.flatMap(({ names }) => names) ?? [])
  const newLines = (path: string) =>
    state.call?.found.flatMap(({ lines }) => lines[path] ?? []) ?? []
  const last = spec.files.length - 1

  const place = (index: number) => {
    const folders = new Set(
      spec.files.slice(0, index + 1).map(({ path }) => folderOf(path)),
    ).size
    return round(
      frame.top + frame.row * (index + 0.5) + frame.gap * (folders - 1),
    )
  }
  const bottom = place(last) + frame.row / 2
  const meterY = round(bottom + meter.above)
  const all = costOfAll(spec.files)
  const toMeter = (tokens: number) =>
    round(clamp(tokens / all, 0, 1) * frame.width)

  const called = state.call?.found.length ?? 0
  const segments = state.spent.map((tokens, id) => {
    const before = state.spent
      .slice(0, id)
      .reduce((sum, value) => sum + value, 0)
    const x = Math.min(toMeter(before), frame.width - SLIVER)
    return {
      id,
      x,
      width: round(Math.max(toMeter(before + tokens) - x, SLIVER)),
      isNew: id >= state.spent.length - called,
    }
  })
  const rows = spec.files.map(({ path, code }, index): Row => {
    const y = place(index)
    const top = y - strip.height / 2
    const fresh = newLines(path)
    const lookOf = (at: number): LineLook => {
      if (state.clash[path]?.includes(at)) return 'clash'
      if (state.changed[path]?.includes(at)) return 'changed'
      if (fresh.includes(at)) return 'new'
      return state.lines[path]?.includes(at) ? 'seen' : 'unseen'
    }
    const bars = code.flatMap((line, at): Bar[] => {
      if (line === '') return []
      const look = lookOf(at)
      const isLit = look !== 'unseen'
      const indent = line.length - line.trimStart().length
      const scale = (strip.height - 2) / LONG_LINE
      const start = isLit ? 0 : 1 + Math.min(indent, LONG_LINE / 2) * scale
      const height = isLit
        ? strip.height
        : clamp(line.trim().length * scale, 2, strip.height - 1 - start)
      return [
        {
          at,
          x: round(strip.x + strip.pitch * at + (strip.pitch - strip.bar) / 2),
          y: round(top + start),
          width: strip.bar,
          height: round(height),
          look,
        },
      ]
    })
    const shown = path.startsWith(ROOT) ? path.slice(ROOT.length) : path
    const folder = folderOf(shown)
    const isNew = newNames.includes(path)
    const freshBars = isNew ? bars.filter(({ at }) => fresh.includes(at)) : []
    const first = freshBars.at(0)
    const end = freshBars.at(-1)
    const nameWidth = round(shown.length * frame.character)
    const dropOf = (): Row['drop'] => {
      const to = segments.at(called > 1 ? index - called : -1)
      if (!isNew || !to) return null
      const from =
        first && end
          ? { x: first.x, width: round(end.x + end.width - first.x) }
          : { x: frame.name, width: nameWidth }
      return {
        from: boxPath(from.x, top, from.width, strip.height),
        to: boxPath(to.x, meterY, to.width, meter.height),
      }
    }
    return {
      path,
      folder,
      name: shown.slice(folder.length),
      y,
      mark: marks.wrong.includes(path)
        ? 'wrong'
        : marks.right.includes(path)
          ? 'right'
          : null,
      isKnown: state.names.includes(path),
      isNew,
      nameWidth,
      page: { x: strip.x, width: round(strip.pitch * code.length) },
      bars,
      drop: dropOf(),
      delay:
        reach === 'none'
          ? 0
          : round((index / Math.max(last, 1)) * SECONDS.sweep),
    }
  })

  const overStrip = { x: strip.x - 3, width: frame.width - strip.x + 3 }
  const overNames = { x: frame.name - 4, width: strip.x - frame.name - 4 }
  return {
    frame,
    height: round(meterY + meter.height + meter.below),
    rows,
    meter: {
      y: meterY,
      height: meter.height,
      segments,
      limit: toMeter(spec.limit),
      end: frame.width,
    },
    sweep:
      reach === 'none'
        ? null
        : {
            ...(reach === 'names' ? overNames : overStrip),
            from: frame.top,
            to: round(bottom),
          },
  }
}
