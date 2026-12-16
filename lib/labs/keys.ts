/** Where a key moves to in a list that is one stop for Tab, if it moves. */
export const stepByKey = (
  key: string,
  at: number,
  last: number,
): number | undefined => {
  if (key === 'ArrowDown' || key === 'ArrowRight') return Math.min(at + 1, last)
  if (key === 'ArrowUp' || key === 'ArrowLeft') return Math.max(at - 1, 0)
  if (key === 'Home') return 0
  return key === 'End' ? last : undefined
}
