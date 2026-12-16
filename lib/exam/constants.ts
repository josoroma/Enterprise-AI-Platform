import type { ItemState } from '@/lib/exam/types'
import type { Localized } from '@/lib/i18n/types'

/** Minutes left at which the reader is told, besides the clock itself. */
export const TIME_MARKS = [1, 5, 10]

/**
 * The longest time between two readings of the clock that counts. Both happen
 * about a second apart, so a longer one means that the device was asleep.
 */
export const LONGEST_TICK_MS = 5000

/** An answer this soon after a dialog opens by itself was meant for the page. */
export const STRAY_TAP_MS = 1000

export const EXAM_TEXT = {
  start: { es: 'Antes de empezar', en: 'Before you start' },
  lead: {
    es: 'Son {total} preguntas, sin pistas. Verá las respuestas correctas y sus explicaciones cuando entregue el examen.',
    en: 'There are {total} questions and no hints. You’ll see the right answers and their explanations once you submit the exam.',
  },
  ruleTime: {
    es: 'El examen real dura {time}. Aquí el reloj le da el mismo tiempo, y usted puede ocultarlo o hacer el examen sin él.',
    en: 'The real exam gives you {time}. The clock here gives you the same time, and you can hide it or take the exam without it.',
  },
  ruleTypes: {
    es: 'Hay dos tipos de pregunta: {single} de opción múltiple, con una respuesta correcta, y {multiple} de respuesta múltiple, con dos o más.',
    en: 'There are two types of question: {single} multiple choice, with one right answer, and {multiple} multiple response, with two or more.',
  },
  ruleAllSingle: {
    es: 'Todas las preguntas son de opción múltiple, con una respuesta correcta.',
    en: 'Every question is multiple choice, with one right answer.',
  },
  ruleAllMultiple: {
    es: 'Todas las preguntas son de respuesta múltiple, con dos respuestas correctas o más.',
    en: 'Every question is multiple response, with two or more right answers.',
  },
  ruleExactSet: {
    es: 'Una pregunta de respuesta múltiple cuenta como correcta solo si usted elige todas las opciones correctas y ninguna otra.',
    en: 'A multiple response question counts as right only if you choose all the right options and no others.',
  },
  ruleNoPenalty: {
    es: 'Una respuesta incorrecta no resta puntos: vale lo mismo que no responder.',
    en: 'A wrong answer doesn’t take points away: it counts the same as no answer.',
  },
  ruleWeights: {
    es: 'Repartimos las preguntas según el peso de cada área en el examen real.',
    en: 'We divided the questions among the areas by their weight in the real exam.',
  },
  ruleOriginal: {
    es: 'Escribimos todas las preguntas desde cero. Ninguna sale de un examen real.',
    en: 'We wrote every question from scratch. None of them comes from a real exam.',
  },
  ruleCount: {
    es: 'Aquí cuentan todas las preguntas. Un examen real puede incluir algunas que no cuentan para el puntaje.',
    en: 'Every question counts here. A real exam may include some that don’t count toward the score.',
  },
  ruleScore: {
    es: 'El resultado es su porcentaje de respuestas correctas. No equivale al puntaje del examen real.',
    en: 'The result is your percentage of right answers. It isn’t the same as a score on the real exam.',
  },
  ruleSaved: {
    es: 'Puede salir y continuar después en este mismo navegador. Sus respuestas se guardan, y el reloj se detiene mientras la página no está en pantalla, por ejemplo si bloquea el teléfono.',
    en: 'You can leave and continue later in this same browser. Your answers are saved, and the clock stops while the page is off the screen, for example when you lock your phone.',
  },

  areas: { es: 'Preguntas por área', en: 'Questions by area' },
  area: { es: 'Área', en: 'Area' },
  weight: { es: 'Peso', en: 'Weight' },
  questions: { es: 'Preguntas', en: 'Questions' },

  useClock: { es: 'Con reloj: {time}', en: 'With a clock: {time}' },
  replaces: {
    es: 'Si empieza otro intento, se borran las respuestas del anterior. Su resultado pasa a la lista de intentos, que guarda los últimos y siempre el mejor.',
    en: 'If you start another attempt, the answers from the last one are erased. Its result goes to the list of attempts, which keeps the latest ones and always the best one.',
  },
  looking: {
    es: 'Buscando un examen sin terminar en este navegador…',
    en: 'Looking for an exam in progress in this browser…',
  },
  begin: { es: 'Empezar el examen', en: 'Start the exam' },
  beginAgain: {
    es: 'Empezar el intento {number}',
    en: 'Start attempt {number}',
  },
  backToResult: { es: 'Volver al resultado', en: 'Back to the result' },

  position: {
    es: 'Pregunta {number} de {total}',
    en: 'Question {number} of {total}',
  },
  timeLeft: { es: 'Tiempo restante:', en: 'Time left:' },
  hideClock: { es: 'Ocultar el reloj', en: 'Hide the clock' },
  showClock: { es: 'Mostrar el reloj', en: 'Show the clock' },
  lessThan: {
    es: 'Tiempo restante: menos de {time}.',
    en: 'Time left: less than {time}.',
  },
  timeIsUp: {
    es: 'Se acabó el tiempo. Puede entregar ahora o seguir sin reloj.',
    en: 'Time is up. You can submit now or go on without the clock.',
  },
  flag: { es: 'Marcar para revisar', en: 'Mark for review' },
  previous: { es: 'Anterior', en: 'Previous' },
  next: { es: 'Siguiente', en: 'Next' },
  submit: { es: 'Entregar el examen', en: 'Submit the exam' },

  map: { es: 'Todas las preguntas', en: 'All questions' },
  mapItem: { es: 'Pregunta {number}', en: 'Question {number}' },
  flagged: { es: 'marcada para revisar', en: 'marked for review' },
  answeredCount: { es: 'Respondidas: {count}', en: 'Answered: {count}' },
  unfinishedCount: {
    es: 'Incompletas o con opciones de más: {count}',
    en: 'Incomplete or with too many options: {count}',
  },
  emptyCount: { es: 'Sin responder: {count}', en: 'Not answered: {count}' },
  flaggedCount: {
    es: 'Marcadas para revisar: {count}',
    en: 'Marked for review: {count}',
  },

  askSubmit: { es: '¿Entregar el examen?', en: 'Submit the exam?' },
  timeUpTitle: { es: 'Se acabó el tiempo', en: 'Time is up' },
  timeUpBody: {
    es: 'Sus respuestas están guardadas. Puede entregar ahora o seguir sin reloj.',
    en: 'Your answers are saved. You can submit now or go on without the clock.',
  },
  allAnswered: {
    es: 'Respondió todas las preguntas.',
    en: 'You answered every question.',
  },
  countAsWrong: {
    es: 'Las preguntas sin responder, incompletas o con opciones de más cuentan como incorrectas.',
    en: 'Questions left unanswered, incomplete or with too many options count as wrong.',
  },
  noWayBack: {
    es: 'Después de entregar ya no puede cambiar sus respuestas.',
    en: 'You can’t change your answers after you submit.',
  },
  keepGoing: { es: 'Seguir respondiendo', en: 'Keep answering' },
  submitNow: { es: 'Entregar', en: 'Submit' },

  resultNote: {
    es: 'Este es su porcentaje de respuestas correctas. No equivale al puntaje del examen real.',
    en: 'This is your percentage of right answers. It isn’t the same as a score on the real exam.',
  },
  timeUsed: { es: 'Usó {used} de {time}.', en: 'You used {used} of {time}.' },
  timeRanOut: {
    es: 'Se acabó el tiempo ({time}) antes de que entregara el examen.',
    en: 'Time ran out ({time}) before you submitted the exam.',
  },
  again: { es: 'Hacer otro intento', en: 'Take the exam again' },

  byArea: { es: 'Resultado por área', en: 'Result by area' },
  areaScore: {
    es: '{right} de {total}, {percent}',
    en: '{right} of {total}, {percent}',
  },
  lowest: { es: 'Resultado más bajo', en: 'Lowest result' },
  previousScore: {
    es: 'En el intento anterior: {right} de {total}, {percent}',
    en: 'In your previous attempt: {right} of {total}, {percent}',
  },
  toReview: { es: 'Lecciones por repasar', en: 'Lessons to review' },
  missedCount: { es: 'Incorrectas: {count}', en: 'Missed: {count}' },

  attempts: { es: 'Sus intentos', en: 'Your attempts' },
  attempt: { es: 'Intento {number}', en: 'Attempt {number}' },
  bestMark: { es: 'El mejor', en: 'Best' },

  review: { es: 'Revise sus respuestas', en: 'Review your answers' },
  show: { es: 'Mostrar', en: 'Show' },
  all: { es: 'Todas ({count})', en: 'All ({count})' },
  missed: { es: 'Incorrectas ({count})', en: 'Missed ({count})' },
  marked: { es: 'Marcadas ({count})', en: 'Marked ({count})' },
  noneMissed: {
    es: 'Respondió bien todas las preguntas.',
    en: 'You didn’t miss any questions.',
  },
  noneMarked: {
    es: 'No marcó ninguna pregunta para revisar.',
    en: 'You didn’t mark any questions for review.',
  },
  markedForReview: { es: 'Marcada para revisar', en: 'Marked for review' },
  lesson: { es: 'Lección:', en: 'Lesson:' },
  sources: { es: 'Fuentes', en: 'Sources' },
} satisfies Record<string, Localized>

export const ITEM_STATE_TEXT = {
  answered: { es: 'respondida', en: 'answered' },
  unfinished: {
    es: 'incompleta o con opciones de más',
    en: 'incomplete or with too many options',
  },
  empty: { es: 'sin responder', en: 'not answered' },
} satisfies Record<ItemState, Localized>
