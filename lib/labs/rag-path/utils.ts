import { clamp } from '@/lib/labs/numbers'
import {
  CUTS,
  LAST_STEP,
  MAX_PASSAGES,
  START,
} from '@/lib/labs/rag-path/constants'
import type {
  Answer,
  Cut,
  Passage,
  Question,
  RagDocument,
  RagPathState,
  RankedPassage,
  Sentence,
  Setup,
  Topics,
} from '@/lib/labs/rag-path/types'
import type { RagPathSpec } from '@/lib/labs/schema'

/** A passage speaks about what its sentences speak about, added up. */
const addUp = (sentences: readonly Sentence[]): Topics =>
  sentences.reduce<Topics>((sum, { about }) => {
    const next = { ...sum }
    for (const [topic, weight] of Object.entries(about))
      next[topic] = (next[topic] ?? 0) + weight
    return next
  }, {})

export const cutDocuments = (
  documents: readonly RagDocument[],
  cut: Cut,
  isSynced: boolean,
): Passage[] =>
  documents
    .filter(({ isLate }) => isSynced || !isLate)
    .flatMap(({ id, sentences }) => {
      const size = cut === 0 ? sentences.length : cut
      return Array.from(
        { length: Math.ceil(sentences.length / size) },
        (_, index) => {
          const part = sentences.slice(index * size, (index + 1) * size)
          return {
            document: id,
            from: index * size,
            to: index * size + part.length - 1,
            about: addUp(part),
            facts: part.flatMap(({ fact }) => (fact ? [fact] : [])),
          }
        },
      )
    })

const length = (topics: Topics): number =>
  Math.sqrt(Object.values(topics).reduce((sum, w) => sum + w * w, 0))

/**
 * How much of a text is about each topic, from 0 to 1. Multiplied topic by
 * topic and added up, those of two texts give their similarity.
 */
export const measureTopics = (topics: Topics): Topics =>
  Object.fromEntries(
    Object.entries(topics).map(([topic, w]) => [topic, w / length(topics)]),
  )

/** Cosine similarity: 1 when two texts speak about the same in equal parts. */
export const similarity = (a: Topics, b: Topics): number => {
  const shared = Object.entries(a).reduce(
    (sum, [topic, weight]) => sum + weight * (b[topic] ?? 0),
    0,
  )
  const size = length(a) * length(b)
  return size ? shared / size : 0
}

/** Every passage from the most similar to the least. Ties keep their order. */
export const rankPassages = (
  question: Topics,
  passages: readonly Passage[],
): RankedPassage[] =>
  passages
    .map((passage, place) => ({
      ...passage,
      place,
      similarity: similarity(question, passage.about),
    }))
    .sort((a, b) => b.similarity - a.similarity || a.place - b.place)

/** The first answer whose facts all arrived. The last one needs none. */
export const pickAnswer = <Item extends Answer>(
  answers: readonly Item[],
  found: readonly Passage[],
): Item | undefined => {
  const facts = found.flatMap((passage) => passage.facts)
  return answers.find(({ has }) => has.every((fact) => facts.includes(fact)))
}

/** What the model has to read, which the request pays for. */
export const countSentences = (found: readonly Passage[]): number =>
  found.reduce((sum, { from, to }) => sum + to - from + 1, 0)

/** The passages that reach the prompt with one setup. */
export const findPassages = (
  documents: readonly RagDocument[],
  question: Topics,
  { cut, count, isSynced }: Setup,
) =>
  rankPassages(question, cutDocuments(documents, cut, isSynced)).slice(0, count)

/** Every setup the reader can choose, with what it finds. */
export const everySetup = (
  documents: readonly RagDocument[],
  question: { about: Topics; answers: readonly Answer[] },
) =>
  [false, true].flatMap((isSynced) =>
    CUTS.flatMap((cut) =>
      Array.from({ length: MAX_PASSAGES }, (_, index) => {
        const setup = { cut, count: index + 1, isSynced }
        const found = findPassages(documents, question.about, setup)
        return {
          ...setup,
          size: countSentences(found),
          result: pickAnswer(question.answers, found)?.result,
        }
      }),
    ),
  )

/** The fewest sentences that still give the right answer. */
export const leanest = (
  documents: readonly RagDocument[],
  question: { about: Topics; answers: readonly Answer[] },
): number =>
  Math.min(
    ...everySetup(documents, question)
      .filter(({ result }) => result === 'right')
      .map(({ size }) => size),
  )

/** A for the first document, as its page says. */
export const nameLetter = (document: number): string =>
  String.fromCharCode(65 + document)

/** "B" for a whole document, "B2" for one sentence and "B1–3" for three. */
export const namePassage = (
  document: number,
  { from, to }: Pick<Passage, 'from' | 'to'>,
  cut: Cut,
): string => {
  const letter = nameLetter(document)
  if (cut === 0) return letter
  return from === to ? `${letter}${from + 1}` : `${letter}${from + 1}–${to + 1}`
}

export const questionOf = (
  { questions }: RagPathSpec,
  id: string,
): Question => {
  const question = questions.find((item) => item.id === id) ?? questions[0]
  if (!question) throw new Error('The lab has no questions')
  return question
}

/** Everything one search gives: the order, what goes and what is answered. */
export const searchPath = (
  spec: RagPathSpec,
  { questionId, setup }: Pick<RagPathState, 'questionId' | 'setup'>,
) => {
  const { documents } = spec
  const { about, answers } = questionOf(spec, questionId)
  const ranked = rankPassages(
    about,
    cutDocuments(documents, setup.cut, setup.isSynced),
  ).map((passage) => ({
    ...passage,
    code: namePassage(
      documents.findIndex(({ id }) => id === passage.document),
      passage,
      setup.cut,
    ),
  }))
  const found = ranked.slice(0, setup.count)
  return { ranked, found, answer: pickAnswer(answers, found) }
}

/** The facts that the answer is made of. */
export const usedFacts = (
  spec: RagPathSpec,
  state: Pick<RagPathState, 'questionId' | 'setup'>,
): readonly string[] => searchPath(spec, state).answer?.has ?? []

export const startPath = ({ questions }: RagPathSpec): RagPathState => ({
  questionId: questions[0]?.id ?? '',
  setup: START,
  step: 0,
  tried: [],
})

export const goToStep = (state: RagPathState, step: number): RagPathState => ({
  ...state,
  step: clamp(step, 0, LAST_STEP),
})

/** Another question goes as far as the one before, so both can be compared. */
export const chooseQuestion = (
  state: RagPathState,
  questionId: string,
): RagPathState => ({ ...state, questionId })

/** Whoever changes the search wants to know how the answer turns out. */
export const changeSetup = (
  state: RagPathState,
  change: Partial<Setup>,
): RagPathState => ({
  ...state,
  setup: { ...state.setup, ...change },
  step: LAST_STEP,
})

const isSameSetup = (a: Setup, b: Setup) =>
  a.cut === b.cut && a.count === b.count && a.isSynced === b.isSynced

/** Nobody has touched anything, so there is nothing to start over. */
export const isAtStart = (
  spec: RagPathSpec,
  { questionId, setup, step, tried }: RagPathState,
): boolean =>
  questionId === spec.questions[0]?.id &&
  isSameSetup(setup, START) &&
  step === 0 &&
  tried.length === 0

/** Counts the setup on screen as tried, once its answer to the goal is seen. */
export const settle = (
  spec: RagPathSpec,
  state: RagPathState,
): RagPathState => {
  const { questionId, setup, step, tried } = state
  const counts =
    questionId === spec.questions[0]?.id &&
    step === LAST_STEP &&
    !tried.some((item) => isSameSetup(item, setup))
  return counts ? { ...state, tried: [...tried, setup] } : state
}

/** The fewest sentences that have given the right answer so far. */
export const bestTry = (
  spec: RagPathSpec,
  { tried }: RagPathState,
): number | null => {
  const questionId = spec.questions[0]?.id ?? ''
  const sizes = tried.flatMap((setup) => {
    const { found, answer } = searchPath(spec, { questionId, setup })
    return answer?.result === 'right' ? [countSentences(found)] : []
  })
  return sizes.length > 0 ? Math.min(...sizes) : null
}
