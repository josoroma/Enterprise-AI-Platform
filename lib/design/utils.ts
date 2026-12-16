import type { Oklch } from '@/lib/design/types'

/** Reads `oklch(L C H)`, with an optional alpha that is ignored. */
export const parseOklch = (value: string): Oklch => {
  const match = /oklch\(\s*([\d.]+)\s+([\d.]+)\s+([\d.]+)/.exec(value)
  if (!match) throw new Error(`Not an oklch() color: ${value}`)
  return {
    lightness: Number(match[1]),
    chroma: Number(match[2]),
    hue: Number(match[3]),
  }
}

/** WCAG relative luminance of an OKLCH color, clipped to sRGB. */
export const luminance = ({ lightness, chroma, hue }: Oklch): number => {
  const angle = (hue * Math.PI) / 180
  const a = chroma * Math.cos(angle)
  const b = chroma * Math.sin(angle)
  const long = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const medium = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const short = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3
  const clip = (channel: number) => Math.min(1, Math.max(0, channel))
  const red = clip(
    4.0767416621 * long - 3.3077115913 * medium + 0.2309699292 * short,
  )
  const green = clip(
    -1.2684380046 * long + 2.6097574011 * medium - 0.3413193965 * short,
  )
  const blue = clip(
    -0.0041960863 * long - 0.7034186147 * medium + 1.707614701 * short,
  )
  return 0.2126 * red + 0.7152 * green + 0.0722 * blue
}

/** WCAG contrast ratio between two opaque OKLCH colors, from 1 to 21. */
export const contrastRatio = (first: string, second: string): number => {
  const a = luminance(parseOklch(first))
  const b = luminance(parseOklch(second))
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

/** The `--name: value;` pairs of a CSS block. */
export const readTokens = (css: string): Record<string, string> =>
  Object.fromEntries(
    [...css.matchAll(/--([\w-]+):\s*([^;]+);/g)].map(([, name, value]) => [
      name,
      (value ?? '').replace(/\s+/g, ' ').trim(),
    ]),
  )

/** Splits `light-dark(a, b)`; a plain value is the same in both schemes. */
export const splitSchemes = (
  value: string,
): { light: string; dark: string } => {
  const match = /^light-dark\(\s*(.+\)),\s*(.+\))\s*\)$/.exec(value)
  return match?.[1] && match[2]
    ? { light: match[1], dark: match[2] }
    : { light: value, dark: value }
}
