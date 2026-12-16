/** A repeatable sequence of numbers in [0, 1) for a text seed (mulberry32). */
export const seeded = (seed: string): (() => number) => {
  let state = [...seed].reduce(
    (hash, character) =>
      Math.imul(hash ^ (character.codePointAt(0) ?? 0), 16777619),
    2166136261,
  )
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let mixed = Math.imul(state ^ (state >>> 15), 1 | state)
    mixed = (mixed + Math.imul(mixed ^ (mixed >>> 7), 61 | mixed)) ^ mixed
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296
  }
}

/** Shuffles a copy. The same seed always gives the same order. */
export const seededShuffle = <Item>(
  items: readonly Item[],
  seed: string,
): Item[] => {
  const next = seeded(seed)
  return items
    .map((item) => ({ item, rank: next() }))
    .sort((a, b) => a.rank - b.rank)
    .map(({ item }) => item)
}

/** A bell-shaped number around 0, for invented data (Box-Muller). */
export const bell = (next: () => number): number =>
  Math.sqrt(-2 * Math.log(1 - next())) * Math.cos(2 * Math.PI * next())
