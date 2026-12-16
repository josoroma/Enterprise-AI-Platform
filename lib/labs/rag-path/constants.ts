import type { Localized } from '@/lib/i18n/types'
import type { Cut, Frame, Result, Setup, Size } from '@/lib/labs/rag-path/types'

/** Sentences in each passage. 0 keeps the document whole. */
export const CUTS = [1, 3, 0] as const

export const MAX_PASSAGES = 4

/** How the lab opens: whole documents, one passage, and one not loaded yet. */
export const START: Setup = { cut: 0, count: 1, isSynced: false }

/** What has happened by each step. */
export const STEP = {
  documents: 0,
  cut: 1,
  numbers: 2,
  ranking: 3,
  prompt: 4,
  answer: 5,
} as const

export const LAST_STEP = STEP.answer

/** Passing over a setup on the way to another one does not count as a try. */
export const REST_MS = 600

/** In seconds, as Motion takes it. */
export const MOTIONS = {
  move: { duration: 0.5, ease: [0.3, 0, 0.2, 1] },
  fade: { duration: 0.15 },
  draw: { duration: 0.35, delay: 0.35, ease: 'easeOut' },
} as const

export const STILL = {
  move: { duration: 0 },
  fade: { duration: 0 },
  draw: { duration: 0 },
} as const

/** Sizes every drawing shares, in viewBox units. */
export const PAGE = {
  /** Keeps the outline of the first page inside the viewBox. */
  edge: 0.75,
  head: 25,
  foot: 8,
  side: 9,
  fold: 11,
  rowGap: 12,
} as const
export const LINE = { pitch: 8, thickness: 4, cutGap: 4, pad: 2.5 } as const
export const TEXT = {
  /** 12 pixels on screen where the narrow drawing starts, at 304. */
  size: 12.25,
  /** From the middle of a line of text down to its baseline. */
  drop: 4.2,
  /** About how wide a character is. */
  character: 6.2,
  /** How wide one is in a code such as A1, where all are the same. */
  mono: 7.35,
} as const
export const TITLE = { height: 14, rows: 4 } as const
export const ROW = {
  pitch: 23,
  widest: 40,
  gap: 5,
  slot: 42,
  inset: 6,
} as const
export const TOPICS = { height: 18, split: 4, fill: 0.62 } as const
export const PILL = { width: 64, height: 20 } as const
/** The code of a passage inside its seat, and what surrounds its lines. */
export const SEAT = { code: 19, side: 42, pad: 5, empty: 18 } as const
/** Room under the prompt for what leaves it towards the answer. */
export const TAIL = 14

/**
 * A 375px page leaves about 310px for the narrow drawing, so a unit is a pixel.
 * It goes down the page. The wide one takes over at 640px and goes from left
 * to right. The small one is for a 320px page and for large browser text.
 */
export const FRAMES = {
  small: {
    width: 250,
    top: 1,
    pages: { width: 250, columns: 2, gap: 14 },
    ranking: {
      x: 0,
      width: 250,
      rows: 6,
      topics: { x: 70, width: 54 },
      bar: { x: 134, width: 72 },
    },
    prompt: { x: 0, width: 250, flow: 'across', seat: 52, gap: 8 },
  },
  narrow: {
    width: 310,
    top: 1,
    pages: { width: 310, columns: 4, gap: 10 },
    ranking: {
      x: 0,
      width: 310,
      rows: 6,
      topics: { x: 72, width: 74 },
      bar: { x: 160, width: 106 },
    },
    prompt: { x: 0, width: 310, flow: 'across', seat: 67, gap: 8 },
  },
  wide: {
    width: 640,
    top: 24,
    pages: { width: 174, columns: 2, gap: 14 },
    ranking: {
      x: 200,
      width: 266,
      rows: 10,
      topics: { x: 72, width: 70 },
      bar: { x: 154, width: 72 },
    },
    prompt: { x: 496, width: 144, flow: 'down', seat: 108, gap: 5 },
  },
} satisfies Record<Size, Frame>

/** Short enough for one row on a phone. */
export const CUT_NAMES: Record<Cut, Localized> = {
  1: { es: '1 oración', en: '1 sentence' },
  3: { es: '3 oraciones', en: '3 sentences' },
  0: { es: 'Documento entero', en: 'Whole document' },
}

/** One word for how each answer turned out. */
export const RESULT_NAMES: Record<Result, Localized> = {
  right: { es: 'Correcta', en: 'Right' },
  outdated: { es: 'Desactualizada', en: 'Outdated' },
  incomplete: { es: 'Incompleta', en: 'Incomplete' },
  unknown: { es: 'Sin el dato', en: 'Not found' },
}

/** What each step does, in one line next to its slider. */
export const STEP_NAMES: Localized[] = [
  {
    es: 'Avance con las flechas para seguir el camino de la pregunta.',
    en: 'Move forward with the arrows to follow the question on its way.',
  },
  {
    es: 'Cada documento se corta en fragmentos.',
    en: 'Each document is cut into chunks.',
  },
  {
    es: 'La pregunta se convierte en números: una barra por tema.',
    en: 'The question becomes numbers: one bar for each topic.',
  },
  {
    es: 'La búsqueda ordena los fragmentos por similitud.',
    en: 'The search sorts the chunks by similarity.',
  },
  {
    es: 'Los fragmentos más parecidos entran al prompt con la pregunta.',
    en: 'The most similar chunks go into the prompt with the question.',
  },
  {
    es: 'El modelo responde con lo que hay en el prompt.',
    en: 'The model answers with what is in the prompt.',
  },
]

export const RAG_PATH_TEXT = {
  title: { es: 'Lo que encuentra la búsqueda', en: 'What the search finds' },
  task: {
    es: 'Elija una pregunta y mire qué fragmentos llegan al prompt. Después cambie la búsqueda y compare las respuestas.',
    en: 'Choose a question and see which chunks reach the prompt. Then change the search and compare the answers.',
  },
  question: { es: 'Pregunta', en: 'Question' },
  step: { es: 'Paso', en: 'Step' },
  stepOf: { es: '{step} de {last}', en: '{step} of {last}' },
  stepWhole: {
    es: 'Cada documento queda entero, como un solo fragmento.',
    en: 'Each document stays whole, as a single chunk.',
  },
  stepOne: {
    es: 'El fragmento más parecido entra al prompt con la pregunta.',
    en: 'The most similar chunk goes into the prompt with the question.',
  },
  cut: { es: 'Cortar en', en: 'Cut into' },
  count: {
    es: 'Fragmentos que llegan al prompt',
    en: 'Chunks that reach the prompt',
  },
  load: { es: 'Cargar «{title}»', en: 'Load “{title}”' },

  documents: { es: 'Documentos', en: 'Documents' },
  notLoaded: { es: 'sin cargar', en: 'not loaded' },
  topics: { es: 'Temas', en: 'Topics' },
  similarity: { es: 'Similitud', en: 'Similarity' },
  prompt: { es: 'Prompt', en: 'Prompt' },
  sentences: { es: 'Oraciones: {n}', en: 'Sentences: {n}' },
  more: { es: '{n} más', en: '{n} more' },

  answer: { es: 'El modelo responde', en: 'The model answers' },
  noAnswer: { es: 'Todavía no hay respuesta.', en: 'No answer yet.' },
  cites: { es: 'Cita {letter}, «{title}»', en: 'Cites {letter}, “{title}”' },

  reads: { es: 'Lo que lee el modelo', en: 'What the model reads' },
  underlined: {
    es: 'Subrayado: lo que usa la respuesta',
    en: 'Underlined: what the answer uses',
  },
  readsNothing: {
    es: 'Nada todavía. Los fragmentos llegan al prompt en el paso 4.',
    en: 'Nothing yet. The chunks reach the prompt in step 4.',
  },
  allChunks: { es: 'Todos los fragmentos: {n}', en: 'All the chunks: {n}' },
  leftOut: {
    es: 'Fragmentos fuera del prompt: {n}',
    en: 'Chunks left out of the prompt: {n}',
  },

  readDocuments: {
    es: 'Documentos cargados: {loaded} de {total}. La búsqueda solo puede encontrar lo que está cargado.',
    en: 'Documents loaded: {loaded} of {total}. The search can only find what is loaded.',
  },
  readWhole: {
    es: 'Fragmentos: {n}, uno por documento. Antes de que alguien pregunte, un modelo de embeddings convierte cada fragmento en números, y esos números se guardan.',
    en: 'Chunks: {n}, one for each document. Before anyone asks, an embedding model turns each chunk into numbers, and those numbers are stored.',
  },
  readCut: {
    es: 'De los documentos salieron {n} fragmentos. Antes de que alguien pregunte, un modelo de embeddings convierte cada fragmento en números, y esos números se guardan.',
    en: 'The documents became {n} chunks. Before anyone asks, an embedding model turns each chunk into numbers, and those numbers are stored.',
  },
  readNumbers: {
    es: 'La pregunta también se convierte en números. Cada barra es un tema. Cuanto más alta es, más habla de ese tema la pregunta.',
    en: 'The question becomes numbers too. Each bar is a topic. The taller the bar, the more the question is about that topic.',
  },
  readRanking: {
    es: 'La búsqueda compara los números de la pregunta con los de cada fragmento. El fragmento {code} quedó primero, con una similitud de {value} sobre un máximo de 1. En las barras verticales, los temas de la pregunta están a la izquierda. A la derecha están los otros temas del fragmento, que bajan la similitud.',
    en: 'The search compares the question’s numbers with those of each chunk. Chunk {code} came first, with a similarity of {value} out of a possible 1. In the vertical bars, the question’s topics are on the left. On the right are the chunk’s other topics, which lower the similarity.',
  },
  readPrompt: {
    es: 'La pregunta entra al prompt junto con {codes}. El modelo lee solo eso. Oraciones en el prompt: {n}.',
    en: 'The question goes into the prompt together with {codes}. The model reads only that. Sentences in the prompt: {n}.',
  },
  right: {
    es: 'La respuesta cita «{document}». Oraciones en el prompt: {n}.',
    en: 'The answer cites “{document}”. Sentences in the prompt: {n}.',
  },
  rightJoined: {
    es: 'La respuesta junta lo que dicen {codes}, y cita «{document}». Oraciones en el prompt: {n}.',
    en: 'The answer combines what {codes} say and cites “{document}”. Sentences in the prompt: {n}.',
  },
  rightDespiteOld: {
    es: 'La respuesta cita «{document}». El dato viejo también llegó al prompt, en {old}. Aquí el modelo usa el nuevo, pero uno real puede confundirse. Oraciones en el prompt: {n}.',
    en: 'The answer cites “{document}”. The old fact reached the prompt too, in {old}. Here the model uses the new one, but a real model can mix them up. Sentences in the prompt: {n}.',
  },
  outdated: {
    es: 'La respuesta cita «{document}». El documento más nuevo no está cargado, así que la búsqueda no puede encontrarlo.',
    en: 'The answer cites “{document}”. The newest document is not loaded, so the search cannot find it.',
  },
  outdatedAhead: {
    es: 'La respuesta cita «{document}». El fragmento {first} ({high}) quedó delante de {second} ({low}), que es más nuevo. La similitud compara de qué hablan los textos y no sabe cuál sigue vigente.',
    en: 'The answer cites “{document}”. Chunk {first} ({high}) came ahead of {second} ({low}), which is newer. Similarity compares what the texts are about and does not know which one is current.',
  },
  incomplete: {
    es: 'Falta un dato. Está en {code}, que quedó fuera del prompt.',
    en: 'One fact is missing. It is in {code}, which was left out of the prompt.',
  },
  incompleteLate: {
    es: 'Falta un dato. Está en el documento que no se ha cargado.',
    en: 'One fact is missing. It is in the document that has not been loaded.',
  },
  unknown: {
    es: 'La búsqueda trae lo más parecido, aunque no sirva. Aquí fue el fragmento {code}, con una similitud de {value}. Ningún fragmento del prompt tiene el dato, y el modelo lo dice en lugar de inventar.',
    en: 'The search brings back the closest match even when it does not help. Here it was chunk {code}, with a similarity of {value}. No chunk in the prompt has the fact, and the model says so instead of making it up.',
  },

  picture: {
    es: 'Documentos: {documents}.',
    en: 'Documents: {documents}.',
  },
  pictureLoaded: { es: '{letter} ({title})', en: '{letter} ({title})' },
  pictureNotLoaded: {
    es: '{letter} ({title}), sin cargar',
    en: '{letter} ({title}), not loaded',
  },
  pictureCut: { es: 'Fragmentos: {codes}.', en: 'Chunks: {codes}.' },
  pictureRanking: {
    es: 'Fragmentos por similitud con la pregunta: {codes}.',
    en: 'Chunks by similarity to the question: {codes}.',
  },
  picturePrompt: {
    es: 'En el prompt, con la pregunta: {codes}. Oraciones: {n}.',
    en: 'In the prompt, with the question: {codes}. Sentences: {n}.',
  },
  pictureUsed: {
    es: 'La respuesta sale de {codes}.',
    en: 'The answer comes from {codes}.',
  },

  goal: {
    es: 'Consiga la respuesta correcta a la primera pregunta con la menor cantidad de oraciones en el prompt.',
    en: 'Get the right answer to the first question with the fewest sentences in the prompt.',
  },
  hintLoad: {
    es: 'Pista: la búsqueda solo encuentra lo que está cargado.',
    en: 'Hint: the search only finds what is loaded.',
  },
  hintRead: {
    es: 'Pista: lea los fragmentos que quedaron fuera del prompt.',
    en: 'Hint: read the chunks that were left out of the prompt.',
  },
  hintFewer: {
    es: 'Ya consiguió la respuesta correcta con {n} oraciones en el prompt. Puede conseguirla con menos, y así paga por menos texto.',
    en: 'You already got the right answer with {n} sentences in the prompt. You can get it with fewer and pay for less text.',
  },
  goalWhy: {
    es: 'Oraciones en el prompt: {n}, la menor cantidad que da la respuesta correcta. {finding}',
    en: 'Sentences in the prompt: {n}, the fewest that give the right answer. {finding}',
  },
  simulated: {
    es: 'Aquí cada texto tiene números puestos a mano, que dicen cuánto habla de cada tema. Las respuestas ya estaban escritas. En un sistema real, el modelo de embeddings produce vectores de cientos de números. El modelo de lenguaje redacta cada respuesta, y a veces inventa cuando le falta el dato.',
    en: 'Here, each text has numbers set by hand, which say how much it is about each topic. The answers were already written. In a real system, the embedding model produces vectors of hundreds of numbers. The language model writes each answer, and sometimes makes one up when the fact is missing.',
  },
} satisfies Record<string, Localized>
