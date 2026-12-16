import {
  BANDS,
  DRAWING,
  LEG_SECONDS,
} from '@/lib/labs/guardrail-filter/constants'
import type {
  Frame,
  Gate,
  Jaw,
  Lane,
  LaneDrawing,
  Leg,
  Picture,
} from '@/lib/labs/guardrail-filter/types'
import { wrapLines } from '@/lib/labs/text'

/**
 * The stretches a message covers. One that goes in crosses the model and comes
 * out as an answer, which no longer looks like the message.
 */
export const measureWay = (
  { side, ending, sure }: Pick<Lane, 'side' | 'ending' | 'sure'>,
  { start, entrance, model, exit, end }: Frame,
): Leg[] => {
  const band = sure ? BANDS[sure] : 0
  const half = DRAWING.bar / 2
  const toGate = { from: model.to, to: exit - half, band, delay: 0 }
  if (side !== 'out')
    return ending === 'stop'
      ? [{ from: start, to: entrance - half, band, delay: 0 }]
      : [
          { from: start, to: model.from, band, delay: 0 },
          { from: model.to, to: end, band: 0, delay: LEG_SECONDS },
        ]
  if (ending === 'pass') return [{ ...toGate, to: end }]
  return ending === 'stop'
    ? [toGate]
    : [toGate, { from: toGate.to, to: end, band: 0, delay: LEG_SECONDS }]
}

/**
 * A name and an address, between the exit gate and the arrow at the end. The
 * smallest drawing has room for one block, which still reads as covered text.
 */
const placeCovers = (
  { ending }: Pick<Lane, 'ending'>,
  { exit, end }: Frame,
): number[] => {
  if (ending !== 'mask') return []
  const { width, gap } = DRAWING.cover
  const from = exit + DRAWING.bar / 2
  const room = end - DRAWING.arrow - from
  const count = Math.min(2, Math.floor((room - gap) / (width + gap)))
  const space = (room - count * width) / (count + 1)
  return Array.from(
    { length: count },
    (_, at) => from + space + at * (width + space),
  )
}

const drawLane = (lane: Lane, frame: Frame, y: number): LaneDrawing => {
  const { fontSize, leading } = DRAWING
  const legs = measureWay(lane, frame)
  const lines = frame.words
    ? wrapLines(lane.text, frame.words.characters, 2)
    : []
  return {
    lane,
    y,
    words: lines.map((text, at) => ({
      text,
      y: y + fontSize * 0.35 + (at - (lines.length - 1) / 2) * leading,
    })),
    legs,
    covers: placeCovers(lane, frame),
    arrival: legs.length * LEG_SECONDS,
  }
}

/**
 * The two halves of the post at each side of a lane. The halves of two lanes
 * overlap a little where they meet, so together they look like one post.
 */
const drawJaws = (
  { lane, y }: LaneDrawing,
  gate: Gate,
  pitch: number,
): Jaw[] => {
  const overlap = 1
  const height = (pitch - lane.slots[gate]) / 2 + overlap
  const top = y - pitch / 2 - overlap
  return [
    { id: `${lane.id}-above`, y: top, height },
    {
      id: `${lane.id}-below`,
      y: y + pitch / 2 + overlap - height,
      height,
    },
  ]
}

export const drawPicture = (
  lanes: readonly Lane[],
  frame: Frame,
  hasSecret: boolean,
): Picture => {
  const { header, prompt, pad } = DRAWING
  const top = header + pad + (hasSecret ? prompt : 0)
  const bottom = top + lanes.length * frame.pitch
  const drawn = lanes.map((lane, at) =>
    drawLane(lane, frame, top + (at + 0.5) * frame.pitch),
  )
  // What a tool brings goes past the end of the entrance gate.
  const entering = drawn.filter(({ lane }) => lane.side === 'in')
  const gate = (id: Gate, x: number, through: readonly LaneDrawing[]) => ({
    id,
    x,
    from: header,
    to: top + through.length * frame.pitch,
    jaws: through.flatMap((lane) => drawJaws(lane, id, frame.pitch)),
  })
  const { from, to } = frame.model
  return {
    frame,
    height: bottom + pad + 1,
    top,
    lanes: drawn,
    gates: [
      gate('in', frame.entrance, entering),
      gate('out', frame.exit, drawn),
    ],
    model: {
      x: from,
      y: header,
      width: to - from,
      height: bottom + pad - header,
    },
    secret: hasSecret
      ? {
          x: from + pad,
          y: header + pad,
          width: to - from - 2 * pad,
          out: (to + frame.exit - DRAWING.bar / 2) / 2,
        }
      : null,
  }
}
