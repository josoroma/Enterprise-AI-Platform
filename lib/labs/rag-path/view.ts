import { formatList, formatNumber } from '@/lib/format/utils'
import type { Locale } from '@/lib/i18n/types'
import { fillText, pick } from '@/lib/i18n/utils'
import {
  FRAMES,
  LAST_STEP,
  RAG_PATH_TEXT,
  RESULT_NAMES,
  STEP,
  STEP_NAMES,
} from '@/lib/labs/rag-path/constants'
import { drawPath } from '@/lib/labs/rag-path/geometry'
import type {
  Answer,
  Chunk,
  RagPathState,
  RagPathView,
} from '@/lib/labs/rag-path/types'
import {
  bestTry,
  countSentences,
  leanest,
  nameLetter,
  questionOf,
  searchPath,
} from '@/lib/labs/rag-path/utils'
import type { RagPathSpec } from '@/lib/labs/schema'

type Search = ReturnType<typeof searchPath>
type Found = Search['ranked'][number]

const say = (
  text: keyof typeof RAG_PATH_TEXT,
  locale: Locale,
  values: Record<string, string | number> = {},
) => fillText(pick(RAG_PATH_TEXT[text], locale), values)

const listCodes = (passages: readonly { code: string }[], locale: Locale) =>
  formatList(
    passages.map(({ code }) => code),
    locale,
  )

const hasSome = (facts: readonly string[], wanted: readonly string[]) =>
  facts.some((fact) => wanted.includes(fact))

/** What a right answer took from the prompt, and what it had to pass over. */
const describeRight = (
  { answers }: { answers: readonly Answer[] },
  { found, answer }: Search,
  values: { document: string; n: string },
  locale: Locale,
): string => {
  const used = found.filter(({ facts }) => hasSome(facts, answer?.has ?? []))
  if (used.length > 1)
    return say('rightJoined', locale, {
      ...values,
      codes: listCodes(used, locale),
    })
  const oldFacts = answers.flatMap(({ has, result }) =>
    result === 'outdated' ? has : [],
  )
  const old = found.find(({ facts }) => hasSome(facts, oldFacts))
  return old
    ? say('rightDespiteOld', locale, { ...values, old: old.code })
    : say('right', locale, values)
}

/** What the answer on screen rests on, and why it turned out that way. */
const describeAnswer = (
  spec: RagPathSpec,
  state: RagPathState,
  { ranked, found, answer }: Search,
  locale: Locale,
): string => {
  if (!answer) return ''
  const { documents } = spec
  const { isSynced } = state.setup
  const question = questionOf(spec, state.questionId)
  const number = (value: number, decimals = 0) =>
    formatNumber(value, locale, decimals)
  const cited = documents.find(({ id }) => id === answer.cites)
  const values = {
    document: cited ? pick(cited.title, locale) : '',
    n: number(countSentences(found)),
  }
  const late = documents.find(({ isLate }) => isLate)
  const [top] = ranked
  if (answer.result === 'right')
    return describeRight(question, { ranked, found, answer }, values, locale)
  if (answer.result === 'unknown')
    return say('unknown', locale, {
      code: top?.code ?? '',
      value: number(top?.similarity ?? 0, 2),
    })
  if (answer.result === 'incomplete') {
    const whole = question.answers.find(({ result }) => result === 'right')
    const missing = ranked
      .slice(found.length)
      .find(({ facts }) => hasSome(facts, whole?.has ?? []))
    return missing
      ? say('incomplete', locale, { code: missing.code })
      : say('incompleteLate', locale)
  }
  const first = found.find(({ document }) => document === answer.cites)
  const second = ranked.find(({ document }) => document === late?.id)
  return isSynced && first && second
    ? say('outdatedAhead', locale, {
        ...values,
        first: first.code,
        high: number(first.similarity, 2),
        second: second.code,
        low: number(second.similarity, 2),
      })
    : say('outdated', locale, values)
}

/** What this step did, before there is an answer. */
const describeStep = (
  spec: RagPathSpec,
  { step, setup }: RagPathState,
  { ranked, found }: Search,
  locale: Locale,
): string => {
  const total = spec.documents.length
  if (step === STEP.documents)
    return say('readDocuments', locale, {
      loaded: setup.isSynced ? total : total - 1,
      total,
    })
  if (step === STEP.cut)
    return say(setup.cut === 0 ? 'readWhole' : 'readCut', locale, {
      n: ranked.length,
    })
  if (step === STEP.numbers) return say('readNumbers', locale)
  const [top] = ranked
  if (step === STEP.ranking)
    return say('readRanking', locale, {
      code: top?.code ?? '',
      value: formatNumber(top?.similarity ?? 0, locale, 2),
    })
  return say('readPrompt', locale, {
    codes: listCodes(found, locale),
    n: countSentences(found),
  })
}

/** One line next to the slider, true for the search as it is set up now. */
const nameStep = ({ step, setup }: RagPathState, locale: Locale): string => {
  if (step === STEP.cut && setup.cut === 0) return say('stepWhole', locale)
  if (step === STEP.prompt && setup.count === 1) return say('stepOne', locale)
  return pick(STEP_NAMES[step] ?? { es: '', en: '' }, locale)
}

/** The drawing in words, with what each step has added to it. */
const describePicture = (
  spec: RagPathSpec,
  { step, setup }: RagPathState,
  { ranked, found, answer }: Search,
  locale: Locale,
): string => {
  const documents = spec.documents.map(({ title, isLate }, index) =>
    say(
      isLate && !setup.isSynced ? 'pictureNotLoaded' : 'pictureLoaded',
      locale,
      { letter: nameLetter(index), title: pick(title, locale) },
    ),
  )
  const inOrder = [...ranked].sort((a, b) => a.place - b.place)
  const used = found.filter(({ facts }) => hasSome(facts, answer?.has ?? []))
  return [
    say('picture', locale, { documents: documents.join('; ') }),
    (step === STEP.cut || step === STEP.numbers) &&
      say('pictureCut', locale, {
        codes: inOrder.map(({ code }) => code).join(', '),
      }),
    step >= STEP.ranking &&
      say('pictureRanking', locale, {
        codes: ranked
          .map(
            ({ code, similarity }) =>
              `${code} ${formatNumber(similarity, locale, 2)}`,
          )
          .join(', '),
      }),
    step >= STEP.prompt &&
      say('picturePrompt', locale, {
        codes: found.map(({ code }) => code).join(', '),
        n: countSentences(found),
      }),
    step >= STEP.answer &&
      used.length > 0 &&
      say('pictureUsed', locale, { codes: listCodes(used, locale) }),
  ]
    .filter(Boolean)
    .join(' ')
}

const toChunk = (
  { documents }: RagPathSpec,
  passage: Found,
  { isRanked, used }: { isRanked: boolean; used: readonly string[] },
  locale: Locale,
): Chunk => {
  const document = documents.find(({ id }) => id === passage.document)
  return {
    code: passage.code,
    title: document ? pick(document.title, locale) : '',
    sentences: (
      document?.sentences.slice(passage.from, passage.to + 1) ?? []
    ).map(({ text, fact }) => ({
      text: pick(text, locale),
      isUsed: fact !== undefined && used.includes(fact),
    })),
    similarity: isRanked ? formatNumber(passage.similarity, locale, 2) : null,
  }
}

/** The best so far, or where to look next. */
const describeGoal = (
  spec: RagPathSpec,
  state: RagPathState,
  locale: Locale,
): RagPathView['goal'] => {
  const [first] = spec.questions
  const fewest = first ? leanest(spec.documents, first) : 0
  const best = bestTry(spec, state)
  const reached = best !== null && best <= fewest
  return {
    reached,
    text: reached
      ? say('goalWhy', locale, {
          n: formatNumber(best, locale),
          finding: pick(spec.finding, locale),
        })
      : say('goal', locale),
    hint:
      best !== null
        ? say('hintFewer', locale, { n: formatNumber(best, locale) })
        : say(state.setup.isSynced ? 'hintRead' : 'hintLoad', locale),
  }
}

export const viewPath = (
  spec: RagPathSpec,
  state: RagPathState,
  locale: Locale,
): RagPathView => {
  const { step } = state
  const search = searchPath(spec, state)
  const { ranked, found, answer } = search
  const isAnswered = step === LAST_STEP && answer !== undefined
  const cited = spec.documents.findIndex(({ id }) => id === answer?.cites)
  const citedTitle = spec.documents[cited]?.title
  const isRanked = step >= STEP.ranking
  const sent = step >= STEP.prompt ? found : []
  const others = ranked.slice(sent.length)
  if (!isRanked) others.sort((a, b) => a.place - b.place)
  const late = spec.documents.find(({ isLate }) => isLate)
  const toChunks = (passages: readonly Found[], used: readonly string[]) =>
    passages.map((item) => toChunk(spec, item, { isRanked, used }, locale))
  return {
    step,
    pictures: {
      small: drawPath(spec, state, locale, FRAMES.small),
      narrow: drawPath(spec, state, locale, FRAMES.narrow),
      wide: drawPath(spec, state, locale, FRAMES.wide),
    },
    description: describePicture(spec, state, search, locale),
    stepDisplay: say('stepOf', locale, { step, last: LAST_STEP }),
    stepName: nameStep(state, locale),
    answer: isAnswered
      ? {
          result: answer.result,
          word: pick(RESULT_NAMES[answer.result], locale),
          text: pick(answer.text, locale),
          cites: citedTitle
            ? say('cites', locale, {
                letter: nameLetter(cited),
                title: pick(citedTitle, locale),
              })
            : null,
        }
      : null,
    chunks: {
      sent: toChunks(sent, isAnswered ? answer.has : []),
      others: toChunks(others, []),
    },
    reading: {
      answer: isAnswered ? pick(answer.text, locale) : null,
      text: isAnswered
        ? describeAnswer(spec, state, search, locale)
        : describeStep(spec, state, search, locale),
    },
    goal: describeGoal(spec, state, locale),
    late: late ? pick(late.title, locale) : '',
  }
}
