import { BANDS } from '@/lib/labs/confidence-review/constants'
import type { BandPlot, Frame, Mark } from '@/lib/labs/confidence-review/types'
import { bandAt } from '@/lib/labs/confidence-review/utils'
import { round } from '@/lib/labs/numbers'

const bandWidth = ({ width, margin }: Frame): number =>
  (width - 2 * margin) / BANDS

/** Where a confidence is, right under the same value of the slider. */
export const placeOf = (frame: Frame, confidence: number): number =>
  round(frame.margin + bandAt(confidence) * bandWidth(frame))

export const heightOf = ({ top, up, down, axis }: Frame): number =>
  top + up + down + axis

/** The line the marks stand on and hang from. */
export const floorOf = ({ top, up }: Frame): number => top + up

type Pile = { pitch: number; across: number }

/** The center of each mark of a band, row by row away from the line. */
const pile = (
  frame: Frame,
  { pitch, across }: Pile,
  band: number,
  count: number,
): { x: number; away: number }[] => {
  const left =
    frame.margin +
    band * bandWidth(frame) +
    (bandWidth(frame) - (across - 1) * pitch) / 2
  return Array.from({ length: count }, (_, index) => ({
    x: round(left + (index % across) * pitch),
    away: round((Math.floor(index / across) + 0.5) * pitch + 1),
  }))
}

/** The right ones stand on the line and the wrong ones hang from it. */
export const plotBands = (
  frame: Frame,
  marks: readonly Mark[],
  threshold: number,
): BandPlot[] =>
  Array.from({ length: BANDS }, (_, band) => {
    const here = marks.filter((mark) => mark.band === band)
    const right = here.filter(({ isRight }) => isRight).length
    const floor = floorOf(frame)
    const arm = frame.cross.size / 2
    return {
      band,
      // A line with no length and round ends is a dot.
      right: pile(frame, frame.dot, band, right)
        .map(({ x, away }) => `M${x} ${round(floor - away)}h0`)
        .join(''),
      wrong: pile(frame, frame.cross, band, here.length - right)
        .map(
          ({ x, away }) =>
            `M${round(x - arm)} ${round(floor + away - arm)}l${2 * arm} ${2 * arm}m0 ${-2 * arm}l${-2 * arm} ${2 * arm}`,
        )
        .join(''),
      isPassing: band >= bandAt(threshold),
    }
  })

/** How tall the tallest pile is. */
export const reachOf = (
  { dot, cross }: Frame,
  marks: readonly Mark[],
): { up: number; down: number } => {
  const tallest = (isRight: boolean) =>
    Math.max(
      ...Array.from(
        { length: BANDS },
        (_, band) =>
          marks.filter((mark) => mark.band === band && mark.isRight === isRight)
            .length,
      ),
    )
  return {
    up: Math.ceil(tallest(true) / dot.across) * dot.pitch + 1,
    down: Math.ceil(tallest(false) / cross.across) * cross.pitch + 1,
  }
}
