import { ROWS } from '@/lib/labs/retry-loop/constants'
import type { Frame, PieceView } from '@/lib/labs/retry-loop/types'

/** The middle of a line of a paper, counted from the top of the papers. */
export const rowY = ({ paper }: Frame, index: number): number =>
  paper.head + paper.row * (index + 0.5)

export const paperHeight = ({ paper }: Frame): number =>
  paper.head + paper.row * ROWS + 4

/** Where the extraction starts. The document is at the left edge. */
export const attemptX = ({ inner, paper }: Frame): number => inner - paper.width

/** Halfway between the papers, where the model is. */
export const centerX = ({ inner }: Frame): number => inner / 2

export const pieceX = ({ inner, piece }: Frame, index: number): number =>
  ((inner - piece.width) / 2) * index

/** From a piece of the request down to the model. */
export const tracePiece = (frame: Frame, index: number): string => {
  const { piece, model } = frame
  const x = pieceX(frame, index) + piece.width / 2
  const top = piece.y + piece.height
  const center = centerX(frame)
  if (index === 1) return `M${x} ${top}V${model.y}`
  const side = index === 0 ? -1 : 1
  const middle = model.y + model.height / 2
  const end = center + side * (model.width / 2)
  return `M${x} ${top}C${x} ${middle},${x - side * 12} ${middle},${x - side * 26} ${middle}H${end}`
}

/** From a line of the document to the field that has it. */
export const traceLink = (frame: Frame, from: number, to: number): string => {
  const start = frame.paper.width
  const end = attemptX(frame)
  const middle = (start + end) / 2
  return `M${start} ${rowY(frame, from)}C${middle} ${rowY(frame, from)},${middle} ${rowY(frame, to)},${end} ${rowY(frame, to)}`
}

/** The way back of the exact error, from the check to the request. */
export const traceWire = ({ inner, wire, piece, check }: Frame): string => {
  const bottom = check.y + check.height / 2
  const top = piece.y + piece.height / 2
  const r = Math.min(wire - inner, 8)
  return `M${inner} ${bottom}H${wire - r}Q${wire} ${bottom} ${wire} ${bottom - r}V${top + r}Q${wire} ${top} ${wire - r} ${top}H${inner + 2}`
}

/** A sheet with its corner folded, from its own top left. */
export const traceSheet = (width: number, height: number, fold: number) =>
  `M8 0H${width - fold}L${width} ${fold}V${height - 8}Q${width} ${height} ${width - 8} ${height}H8Q0 ${height} 0 ${height - 8}V8Q0 0 8 0Z`

/** The lines of a piece: together where there is room. */
export const pieceLines = (
  { piece }: Frame,
  { lines }: PieceView,
): readonly string[] => (piece.isOneLine ? [lines.join(' ')] : lines)

/** The places of the blocks in the bar, which shrink when they do not fit. */
export const placeBlocks = (
  costs: readonly number[],
  width: number,
  room: number,
): { x: number; width: number }[] => {
  const total = costs.reduce((sum, cost) => sum + cost, 0)
  const scale = width / Math.max(total, room)
  return costs.map((cost, index) => ({
    x: costs.slice(0, index).reduce((sum, one) => sum + one, 0) * scale,
    width: cost * scale - 2,
  }))
}
