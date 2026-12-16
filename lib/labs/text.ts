/**
 * Splits a text into lines for an SVG, which does not wrap on its own. Words
 * stay whole, and what does not fit ends in an ellipsis. Only a word longer than
 * a line is cut.
 */
export const wrapLines = (
  text: string,
  maxCharacters: number,
  maxLines: number,
): string[] => {
  const lines = text.split(/\s+/).reduce<string[]>((all, word) => {
    const last = all.at(-1)
    return last !== undefined && last.length + word.length < maxCharacters
      ? [...all.slice(0, -1), `${last} ${word}`]
      : [...all, word]
  }, [])
  if (lines.length <= maxLines) return lines
  const makeRoom = (line: string): string => {
    if (line.length < maxCharacters) return line
    const lastSpace = line.lastIndexOf(' ')
    return line.slice(0, lastSpace > 0 ? lastSpace : maxCharacters - 1)
  }
  const kept = lines.slice(0, maxLines)
  return [...kept.slice(0, -1), `${makeRoom(kept.at(-1) ?? '')}…`]
}
