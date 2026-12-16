import { formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  LINE,
  MAX_PASSAGES,
  PAGE,
  PILL,
  RAG_PATH_TEXT,
  ROW,
  SEAT,
  STEP,
  TAIL,
  TEXT,
  TITLE,
  TOPICS,
} from '@/lib/labs/rag-path/constants'
import type {
  Box,
  Frame,
  Label,
  Page,
  Picture,
  RagPathState,
  RankedPassage,
  Row,
  Strip,
  StripLine,
  TopicBar,
  Topics,
} from '@/lib/labs/rag-path/types'
import {
  countSentences,
  cutDocuments,
  measureTopics,
  nameLetter,
  namePassage,
  questionOf,
  searchPath,
  usedFacts,
} from '@/lib/labs/rag-path/utils'
import type { RagPathSpec } from '@/lib/labs/schema'
import { wrapLines } from '@/lib/labs/text'

type Documents = RagPathSpec['documents']

const half = (length: number) => length / 2

const baselineAt = (center: number) => center + TEXT.drop

const linesHeight = (sentences: number) =>
  (sentences - 1) * LINE.pitch + LINE.thickness

/** Where each page and its title go. The setup never moves them. */
const placePages = (documents: Documents, locale: Locale, frame: Frame) => {
  const { columns: most, width: room, gap } = frame.pages
  const total = documents.length
  const columns = Math.min(most, total > most ? Math.ceil(total / 2) : total)
  const width = (room - 2 * PAGE.edge - gap * (columns - 1)) / columns
  const sentences = Math.max(...documents.map((item) => item.sentences.length))
  const height =
    PAGE.head +
    linesHeight(sentences) +
    (sentences - 1) * LINE.cutGap +
    PAGE.foot
  const titles = documents.map(({ title }) =>
    wrapLines(
      pick(title, locale),
      Math.floor(width / TEXT.character),
      TITLE.rows,
    ),
  )
  let y = frame.top
  return documents.map((_, index) => {
    const column = index % columns
    if (index > 0 && column === 0) {
      const above = titles.slice(index - columns, index)
      y +=
        height +
        Math.max(...above.map((lines) => lines.length)) * TITLE.height +
        PAGE.rowGap
    }
    const x = PAGE.edge + column * (width + gap)
    const box = { x, y, width, height }
    return {
      box,
      title: (titles[index] ?? []).map((text, row) => ({
        text,
        x: x + half(width),
        y: y + height + 2 + (row + 1) * TITLE.height,
      })),
    }
  })
}

/** The bottom of a column of pages, titles included. */
const bottomOf = (pages: readonly { title: Label[]; box: Box }[]) =>
  Math.max(...pages.map(({ title, box }) => title.at(-1)?.y ?? box.y))

/** The question's topics come first, so the same place means the same topic. */
const listTopics = (asked: Topics, documents: Documents): string[] => [
  ...new Set([
    ...Object.keys(asked),
    ...documents.flatMap(({ sentences }) =>
      sentences.flatMap(({ about }) => Object.keys(about)),
    ),
  ]),
]

/** A text as bars: the direction that the comparison uses, topic by topic. */
export const drawTopics = (
  about: Topics,
  asked: Topics,
  topics: readonly string[],
  { x, width }: { x: number; width: number },
): TopicBar[] => {
  const weights = measureTopics(about)
  const step = (width - TOPICS.split) / topics.length
  return topics.map((topic, index) => {
    const isAsked = topic in asked
    return {
      key: topic,
      x: x + index * step + (isAsked ? 0 : TOPICS.split),
      width: step * TOPICS.fill,
      height: (weights[topic] ?? 0) * TOPICS.height,
      isAsked,
    }
  })
}

/** How tall a passage is in the prompt: the more sentences, the more room. */
const seatHeight = (sentences: number, { prompt }: Frame) =>
  prompt.flow === 'across'
    ? SEAT.code + linesHeight(sentences) + SEAT.pad + 1
    : Math.max(SEAT.empty, linesHeight(sentences) + 2 * SEAT.pad)

const placeSeats = (
  found: readonly RankedPassage[],
  count: number,
  top: number,
  frame: Frame,
): Box[] => {
  const { x, width, flow, seat, gap } = frame.prompt
  const isAcross = flow === 'across'
  const margin = isAcross
    ? half(width - MAX_PASSAGES * seat - (MAX_PASSAGES - 1) * gap)
    : 8
  let y = top
  return Array.from({ length: count }, (_, index) => {
    const passage = found[index]
    const height = passage
      ? seatHeight(passage.to - passage.from + 1, frame)
      : SEAT.empty
    const box = {
      x: x + margin + (isAcross ? index * (seat + gap) : 0),
      y,
      width: seat,
      height,
    }
    if (!isAcross) y += height + gap
    return box
  })
}

/** The most room the passages of any setup take in the prompt. */
const roomForSeats = (documents: Documents, frame: Frame) => {
  const heights = documents
    .map(({ sentences }) => seatHeight(sentences.length, frame))
    .sort((a, b) => b - a)
    .slice(0, MAX_PASSAGES)
  return frame.prompt.flow === 'across'
    ? Math.max(...heights)
    : heights.reduce((sum, height) => sum + height + frame.prompt.gap, 0)
}

/** Down from `x`, or along the right edge of the prompt and then down. */
const threadPath = (seat: Box, bottom: number, frame: Frame) => {
  if (frame.prompt.flow === 'across')
    return `M${seat.x + half(seat.width)} ${seat.y + seat.height}V${bottom}`
  const rail = frame.width - 16
  const y = seat.y + half(seat.height)
  return `M${seat.x + seat.width} ${y}H${rail - 8}Q${rail} ${y} ${rail} ${y + 8}V${bottom}`
}

const linkPath = (from: { x: number; y: number }, to: Box) => {
  const y = to.y + half(to.height)
  const middle = half(from.x + to.x)
  return `M${from.x} ${from.y}C${middle} ${from.y} ${middle} ${y} ${to.x} ${y}`
}

export const drawPath = (
  spec: RagPathSpec,
  state: RagPathState,
  locale: Locale,
  frame: Frame,
): Picture => {
  const { documents } = spec
  const { step, setup } = state
  const question = questionOf(spec, state.questionId)
  const { ranked, found } = searchPath(spec, state)
  const used = step >= STEP.answer ? usedFacts(spec, state) : []
  const text = (label: keyof typeof RAG_PATH_TEXT) =>
    pick(RAG_PATH_TEXT[label], locale)

  // What never moves: the pages, the ranking's rows and the prompt.
  const places = placePages(documents, locale, frame)
  const isWide = frame.prompt.flow === 'down'
  const pagesBottom = bottomOf(places)
  const { ranking, prompt } = frame
  const top = isWide ? frame.top : pagesBottom + 14
  const rowsTop = top + PILL.height + 10
  const longest = cutDocuments(documents, 1, true).length
  const rowCount = Math.min(ranking.rows, longest)
  const rowsRoom = rowCount * ROW.pitch
  const rowsBottom = rowsTop + rowsRoom + (longest > ranking.rows ? 16 : 0)
  const promptTop = isWide ? frame.top : rowsBottom + 10
  const seatsTop = promptTop + PILL.height + 12
  const promptBottom = seatsTop + roomForSeats(documents, frame) + SEAT.pad
  const height =
    (isWide ? Math.max(pagesBottom, rowsBottom, promptBottom) : promptBottom) +
    TAIL
  const promptBox = {
    x: prompt.x + 1,
    y: promptTop,
    width: prompt.width - 2,
    height: height - TAIL - promptTop,
  }

  const inRanking = (x: number) => ranking.x + x
  // Fewer passages are longer ones, so their rows share the same room.
  const pitch =
    ranked.length > rowCount
      ? ROW.pitch
      : Math.min(ROW.widest, (rowsBottom - rowsTop) / ranked.length)
  const tile = pitch - ROW.gap
  const rowAt = (rank: number) => rowsTop + rank * pitch
  const seats = placeSeats(found, setup.count, seatsTop, frame)
  const topics = listTopics(question.about, documents)
  const topicsAt = {
    x: inRanking(ranking.topics.x),
    width: ranking.topics.width,
  }

  const rankOf = (document: string, from: number) =>
    ranked.findIndex((item) => item.document === document && item.from === from)
  const isSent = (rank: number) =>
    step >= STEP.prompt && rank >= 0 && rank < found.length

  const pages: Page[] = []
  const strips: Strip[] = []
  const lines: StripLine[] = []
  const widest = Math.max(
    ...documents.flatMap(({ sentences }) =>
      sentences.map((sentence) => pick(sentence.text, locale).length),
    ),
  )

  documents.forEach((document, index) => {
    const place = places[index]
    if (!place) return
    const { box, title } = place
    const isLoaded = setup.isSynced || !document.isLate
    const passages = cutDocuments([document], setup.cut, true)
    const share = (position: number) =>
      (document.sentences[position]
        ? pick(document.sentences[position].text, locale).length
        : 0) / widest
    const pageLine = (position: number) => {
      const part = passages.findIndex(
        ({ from, to }) => position >= from && position <= to,
      )
      const apart = step >= STEP.cut ? part * LINE.cutGap : 0
      return box.y + PAGE.head + position * LINE.pitch + apart
    }
    pages.push({
      id: document.id,
      letter: nameLetter(index),
      box,
      title,
      isLoaded,
      notLoaded: text('notLoaded')
        .split(' ')
        .map((word, row) => ({
          text: word,
          x: box.x + half(box.width),
          y: box.y + PAGE.head + 14 + row * TITLE.height,
        })),
      lines: document.sentences.map((_, position) => ({
        key: position,
        x: box.x + PAGE.side,
        y: pageLine(position),
        width: (box.width - 2 * PAGE.side) * share(position),
        isSent: passages.some(
          ({ document: id, from, to }) =>
            position >= from && position <= to && isSent(rankOf(id, from)),
        ),
      })),
    })

    for (const { from, to } of passages) {
      const rank = isLoaded ? rankOf(document.id, from) : -1
      const isRanked = step >= STEP.ranking && rank >= 0
      const isOut = isRanked && rank >= rowCount
      const seat = isSent(rank) ? seats[rank] : undefined
      const slot: Box = {
        x: inRanking(ROW.inset),
        y: isOut ? rowsBottom - tile : rowAt(rank),
        width: ROW.slot,
        height: tile,
      }
      const inPage = (position: number, size: number): Box => ({
        x: box.x + PAGE.side - 2 * LINE.pad,
        y: pageLine(position) - LINE.pad,
        width: box.width - 2 * PAGE.side + 4 * LINE.pad,
        height: linesHeight(size) + 2 * LINE.pad,
      })
      const whole = seat ?? (isRanked ? slot : inPage(from, to - from + 1))
      const code = namePassage(index, { from, to }, setup.cut)
      const lineInSeat = (position: number) =>
        seat &&
        (prompt.flow === 'across'
          ? {
              x: seat.x + SEAT.pad + 2,
              y: seat.y + SEAT.code + (position - from) * LINE.pitch,
              room: seat.width - 2 * SEAT.pad - 4,
            }
          : {
              x: seat.x + SEAT.side,
              y:
                seat.y +
                half(seat.height - linesHeight(to - from + 1)) +
                (position - from) * LINE.pitch,
              room: seat.width - SEAT.side - SEAT.pad - 2,
            })

      for (let position = from; position <= to; position += 1) {
        const key = `${document.id}-${position}`
        const isFirst = position === from
        const inSeat = lineInSeat(position)
        const { fact } = document.sentences[position] ?? {}
        strips.push({
          key,
          code,
          box:
            isFirst || isRanked
              ? whole
              : { ...inPage(position, 1), width: whole.width },
          isShown: isFirst && isLoaded && !isOut && step >= STEP.cut,
          hasCode: isFirst && isRanked,
          codeAt: {
            x:
              whole.x +
              (seat
                ? SEAT.pad + 2 + half(code.length * TEXT.mono)
                : half(ROW.slot)),
            y: baselineAt(
              seat && prompt.flow === 'across'
                ? seat.y + half(SEAT.code) + 0.5
                : whole.y + half(whole.height),
            ),
          },
          isSent: seat !== undefined,
        })
        lines.push({
          key,
          ...(inSeat
            ? {
                x: inSeat.x,
                y: inSeat.y,
                width: inSeat.room * share(position),
              }
            : isRanked
              ? {
                  x: slot.x + ROW.inset,
                  y: slot.y + half(tile),
                  width: ROW.slot - 2 * ROW.inset,
                }
              : {
                  x: box.x + PAGE.side,
                  y: pageLine(position),
                  width: (box.width - 2 * PAGE.side) * share(position),
                }),
          isShown: isLoaded && (inSeat !== undefined || !isRanked),
          isUsed:
            inSeat !== undefined && fact !== undefined && used.includes(fact),
        })
      }
    }
  })

  const rows: Row[] = ranked.slice(0, rowCount).map((passage, rank) => ({
    code: passage.code,
    y: rowAt(rank),
    height: tile,
    isSent: isSent(rank),
    topics: drawTopics(passage.about, question.about, topics, topicsAt),
    bar: passage.similarity * ranking.bar.width,
    value: formatNumber(passage.similarity, locale, 2),
  }))

  const waiting = { x: inRanking(0.75), y: top, ...PILL }
  const usedSeats = seats.filter((_, rank) =>
    found[rank]?.facts.some((fact) => used.includes(fact)),
  )
  const hidden = ranked.length - rowCount
  return {
    frame,
    height,
    pages,
    strips,
    lines,
    question: {
      from: waiting,
      at:
        step >= STEP.prompt
          ? {
              x: prompt.x + (isWide ? 8 : 58),
              y: promptTop + 6,
              ...PILL,
            }
          : waiting,
      topics: drawTopics(question.about, question.about, topics, topicsAt),
      baseline: top + PILL.height - 1,
    },
    rows,
    chosen: {
      x: inRanking(1),
      y: rowsTop - half(ROW.gap),
      width: ranking.width - 2,
      height: Math.min(setup.count, ranked.length) * pitch,
    },
    more:
      hidden > 0
        ? {
            text: fillText(text('more'), { n: formatNumber(hidden, locale) }),
            x: inRanking(ROW.inset + half(ROW.slot)),
            y: rowAt(rowCount) + 11,
          }
        : null,
    prompt: {
      box: promptBox,
      seats,
      heading: {
        text: text('prompt'),
        x: prompt.x + (isWide ? 0 : 10),
        y: isWide ? 12 : baselineAt(promptTop + 6 + half(PILL.height)),
      },
      size: {
        text: fillText(text('sentences'), {
          n: formatNumber(
            step >= STEP.prompt ? countSentences(found) : 0,
            locale,
          ),
        }),
        x: prompt.x + prompt.width - (isWide ? 0 : 10),
        y: isWide ? 12 : baselineAt(promptTop + 6 + half(PILL.height)),
      },
    },
    links:
      isWide && step >= STEP.prompt
        ? found.flatMap((_, rank) => {
            const seat = seats[rank]
            const from = {
              x: inRanking(ranking.width - 1),
              y: rowAt(rank) + half(tile),
            }
            return seat
              ? [
                  {
                    key: String(rank),
                    path: linkPath(from, seat),
                    isEmpty: false,
                  },
                ]
              : []
          })
        : [],
    threads:
      step < STEP.answer
        ? []
        : usedSeats.length > 0
          ? usedSeats.map((seat, index) => ({
              key: String(index),
              path: threadPath(seat, height, frame),
              isEmpty: false,
            }))
          : [
              {
                key: 'empty',
                path: `M${isWide ? frame.width - 16 : half(frame.width)} ${promptBox.y + promptBox.height}V${height}`,
                isEmpty: true,
              },
            ],
  }
}
