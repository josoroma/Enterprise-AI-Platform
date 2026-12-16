import type { Place, TileFrame, Tiles } from '@/lib/labs/next-token/types'

type Box = Place & { width: number }

/** Room at the right for the line of the limit, which follows a tile. */
const LINE_ROOM = 6

/** Pieces that share a word stay on one line, so it can be seen being cut. */
const groupWords = (pieces: readonly string[]): string[][] =>
  pieces.reduce<string[][]>((words, piece) => {
    const word = words.at(-1)
    if (word && !piece.startsWith(' ')) word.push(piece)
    else words.push([piece])
    return words
  }, [])

/** Places rows of boxes, and starts a new line when a group does not fit. */
const flow = (
  groups: readonly (readonly number[])[],
  { width, inset, gap, seam, pitch }: TileFrame,
): Box[] => {
  const right = width - inset - LINE_ROOM
  const boxes: Box[] = []
  let x = inset
  let y = 0
  for (const group of groups) {
    const total =
      group.reduce((sum, one) => sum + one, 0) + seam * (group.length - 1)
    if (x > inset && x + total > right) {
      x = inset
      y += pitch
    }
    for (const one of group) {
      boxes.push({ x, y, width: one })
      x += one + seam
    }
    x += gap - seam
  }
  return boxes
}

/**
 * An answer as a row of tiles up to the limit. One that ends before it gets an
 * end mark and a small box for every token left over. `most` is the highest
 * limit: the drawing keeps room for it, so nothing below moves.
 */
export const drawTiles = (
  pieces: readonly string[],
  limit: number,
  most: number,
  frame: TileFrame,
): Tiles => {
  // The line crosses the first tile of a row a little above and below it.
  const top = (frame.pitch - frame.height) / 2
  const length = pieces.length
  const words = groupWords(pieces).map((word) =>
    word.map((piece) => piece.trim().length * frame.column + 2 * frame.padding),
  )
  const boxes = flow(
    [
      ...words,
      [frame.end],
      ...Array.from({ length: Math.max(0, most - length) }, () => [
        frame.spare,
      ]),
    ],
    frame,
  ).map((box) => ({ ...box, y: box.y + top }))
  const isWhole = limit >= length
  const left = isWhole ? limit - length : 0
  // The end mark takes a box but no token.
  const at = isWhole ? length + left : limit - 1
  const last = boxes[at]
  const next = boxes[at + 1]
  const end = boxes[length]
  const edge = (last?.x ?? 0) + (last?.width ?? 0)
  // Halfway to the next box, which is closer inside a word than between two.
  const room = next && next.y === last?.y ? next.x - edge : frame.gap
  return {
    frame,
    height: (boxes.at(-1)?.y ?? 0) + frame.height + top,
    tiles: pieces.flatMap((piece, index) => {
      const box = boxes[index]
      return box
        ? [{ ...box, index, text: piece.trim(), isWritten: index < limit }]
        : []
    }),
    end: isWhole && end ? { x: end.x, y: end.y } : null,
    spares: boxes
      .slice(length + 1, length + 1 + left)
      .map(({ x, y }) => ({ x, y })),
    barrier: {
      x: edge + room / 2,
      y: last?.y ?? top,
    },
  }
}
