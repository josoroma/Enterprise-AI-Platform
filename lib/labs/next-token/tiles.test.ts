import { describe, expect, it } from 'vitest'

import { LOCALES } from '@/lib/i18n/constants'
import { TILE_FRAMES } from '@/lib/labs/next-token/constants'
import { drawTiles } from '@/lib/labs/next-token/tiles'
import { highestLimit, piecesOf } from '@/lib/labs/next-token/utils'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('next-token', 'inference-parameters', 'length')
const USES = spec.texts.flatMap((text) =>
  LOCALES.map((locale) => ({
    name: `${text.id} ${locale}`,
    pieces: piecesOf(text, locale),
    most: highestLimit(spec, locale),
  })),
)

describe.each(Object.entries(TILE_FRAMES))('drawTiles, %s', (_, frame) => {
  it.each(USES)('keeps $name inside at every limit', ({ pieces, most }) => {
    const heights = new Set<number>()
    for (let limit = 1; limit <= most; limit += 1) {
      const { height, tiles, end, spares, barrier } = drawTiles(
        pieces,
        limit,
        most,
        frame,
      )
      heights.add(height)
      expect(tiles.filter(({ isWritten }) => isWritten)).toHaveLength(
        Math.min(limit, pieces.length),
      )
      expect(spares).toHaveLength(Math.max(0, limit - pieces.length))
      expect(end !== null).toBe(limit >= pieces.length)
      for (const { x, y, width } of tiles) {
        expect(x).toBeGreaterThanOrEqual(0)
        expect(x + width).toBeLessThanOrEqual(frame.width)
        expect(y + frame.height).toBeLessThanOrEqual(height)
      }
      for (const { x, y } of spares) {
        expect(x + frame.spare).toBeLessThanOrEqual(frame.width)
        expect(y + frame.height).toBeLessThanOrEqual(height)
      }
      expect(barrier.x + 2).toBeLessThanOrEqual(frame.width)
      expect(barrier.y - 5).toBeGreaterThanOrEqual(0)
      expect(barrier.y + frame.height + 5).toBeLessThanOrEqual(height)
    }
    // What is under the drawing must not move with the slider.
    expect(heights.size).toBe(1)
  })

  it.each(USES)('puts no tile of $name on another', ({ pieces, most }) => {
    const { tiles } = drawTiles(pieces, most, most, frame)
    tiles.forEach(({ x, y, width }, index) => {
      const next = tiles[index + 1]
      if (next && next.y === y) expect(next.x).toBeGreaterThan(x + width)
    })
  })

  it('keeps the pieces of a word together', () => {
    const { tiles } = drawTiles(['Use', ' una', ' jab', 'onera'], 3, 9, frame)
    const [, una, jab, onera] = tiles
    if (!una || !jab || !onera) throw new Error('A tile is missing')
    expect(onera.y).toBe(jab.y)
    expect(onera.x - jab.x - jab.width).toBeCloseTo(frame.seam, 6)
    expect(jab.x - una.x - una.width).toBeCloseTo(frame.gap, 6)
  })

  it('puts the line right after the last token it lets through', () => {
    const pieces = ['Use', ' una', ' jab', 'onera']
    const { tiles, barrier } = drawTiles(pieces, 2, 6, frame)
    const una = tiles[1]
    const jab = tiles[2]
    expect(barrier.x).toBeGreaterThan((una?.x ?? 0) + (una?.width ?? 0))
    expect(barrier.x).toBeLessThan(jab?.x ?? 0)
    // A cut inside a word falls between its two pieces.
    const inside = drawTiles(pieces, 3, 6, frame).barrier.x
    expect(inside).toBeGreaterThan((jab?.x ?? 0) + (jab?.width ?? 0))
    expect(inside).toBeLessThan(tiles[3]?.x ?? 0)
    // With tokens left over it goes past them.
    const long = drawTiles(pieces, 6, 6, frame)
    expect(long.barrier.x).toBeGreaterThan(long.spares[1]?.x ?? 0)
  })
})
