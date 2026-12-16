/** The next case left to solve, going around from the current one. */
export const nextLeft = <Item extends { id: string }>(
  items: readonly Item[],
  currentId: string,
  isDone: (item: Item) => boolean,
): string | null => {
  const at = items.findIndex(({ id }) => id === currentId)
  const ahead = [...items.slice(at + 1), ...items.slice(0, Math.max(at, 0))]
  return ahead.find((item) => !isDone(item))?.id ?? null
}

/**
 * What to scroll to after a case changes. `CaseStepper` hides one of its two
 * layouts: where the list shows, its chosen case, and on a phone all of it.
 */
export const shownCase = (cases: HTMLElement | null): Element | null => {
  const picked = cases?.querySelector('[aria-checked=true]')
  const isListed = picked instanceof HTMLElement && picked.offsetHeight > 0
  return isListed ? picked.closest('label') : cases
}
