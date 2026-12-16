/**
 * Holds a place in a drawing to a few decimals. Node and the browser differ in
 * the last digits of functions such as `Math.exp`, and the static page and the
 * first render have to write the same drawing.
 */
export const round = (value: number, decimals = 2): number =>
  Math.round(value * 10 ** decimals) / 10 ** decimals

/** The value, or the limit it went past. With no room between them, `max`. */
export const clamp = (value: number, min: number, max: number): number =>
  Math.min(Math.max(value, min), max)
