import type { Localized } from '@/lib/i18n/types'

export const QUESTION_TEXT = {
  check: { es: 'Compruebe lo que entendió', en: 'Check your understanding' },
  position: { es: 'Pregunta {number}.', en: 'Question {number}.' },
  chosenCount: {
    es: 'Opciones elegidas: {chosen} de {needed}',
    en: 'Options chosen: {chosen} of {needed}',
  },
  tooMany: { es: 'Quite {extra}.', en: 'Remove {extra}.' },
  missingOne: {
    es: 'Elija una opción para ver el resultado.',
    en: 'Choose an option to see the result.',
  },
  missingMany: {
    es: 'Elija {needed} opciones para ver el resultado. Ahora tiene {chosen}.',
    en: 'Choose {needed} options to see the result. You have {chosen} now.',
  },
  submit: { es: 'Comprobar', en: 'Check answer' },
  retry: { es: 'Intentar otra vez', en: 'Try again' },
  hint: { es: 'Ver una pista', en: 'Show a hint' },
  right: { es: 'Correcto', en: 'Correct' },
  wrong: { es: 'Incorrecto', en: 'Not correct' },
  unanswered: { es: 'Sin responder', en: 'Not answered' },
  review: { es: 'Explicación de cada opción', en: 'Why, option by option' },
  rightOption: { es: 'Opción correcta', en: 'Right option' },
  wrongOption: { es: 'Opción incorrecta', en: 'Wrong option' },
  chosen: { es: 'su respuesta', en: 'your answer' },
} satisfies Record<string, Localized>

export const PRACTICE_TEXT = {
  intro: {
    es: 'Responda a su ritmo. Cada pregunta tiene una pista, y usted puede volver a responder las veces que quiera.',
    en: 'Go at your own pace. Every question has a hint, and you can try it as often as you like.',
  },
  solved: {
    es: 'Respondidas bien: {right} de {total}',
    en: 'Answered correctly: {right} of {total}',
  },
  solvedMark: { es: 'Ya la respondió bien.', en: 'You got this one right.' },
} satisfies Record<string, Localized>

export const QUIZ_TEXT = {
  intro: {
    es: '{total} preguntas nuevas, sin pistas. Las explicaciones aparecen cuando pida la calificación.',
    en: '{total} new questions, no hints. The explanations appear once you ask for your score.',
  },
  bar: {
    es: 'La lección cuenta como hecha con un {bar} o más. Esa meta la fija este curso.',
    en: 'The lesson counts as done with {bar} or more. This course sets that bar.',
  },
  notExam: {
    es: 'No es el puntaje para aprobar el examen real.',
    en: 'It isn’t the passing score of the real exam.',
  },
  saved: {
    es: 'Mejor resultado: {best}. Intentos: {attempts}.',
    en: 'Best score: {best}. Attempts: {attempts}.',
  },
  unsaved: {
    es: 'Todavía no tiene un resultado.',
    en: 'You have no score yet.',
  },
  submit: { es: 'Calificar', en: 'See my score' },
  missing: {
    es: 'Preguntas por responder: {numbers}.',
    en: 'Questions still to answer: {numbers}.',
  },
  result: { es: 'Su resultado', en: 'Your result' },
  score: {
    es: '{right} de {total} correctas, {percent}',
    en: '{right} of {total} correct, {percent}',
  },
  passed: {
    es: 'Lección hecha. Llegó a la meta del {bar}.',
    en: 'Lesson done. You reached the {bar} bar.',
  },
  stillDone: {
    es: 'Esta vez no llegó al {bar}. La lección sigue hecha gracias a su mejor resultado, {best}.',
    en: 'You didn’t reach {bar} this time. The lesson stays done because of your best score, {best}.',
  },
  notPassed: {
    es: 'La lección cuenta como hecha con un {bar} o más. Repase lo que respondió mal y haga otra vez el cuestionario.',
    en: 'The lesson counts as done with {bar} or more. Review what you missed and take the quiz again.',
  },
  byObjective: { es: 'Resultado por objetivo', en: 'Result by objective' },
  objectiveRight: {
    es: 'Bien. Correctas: {right} de {total}',
    en: 'Good. Correct answers: {right} of {total}',
  },
  objectiveWrong: {
    es: 'Por repasar. Correctas: {right} de {total}',
    en: 'To review. Correct answers: {right} of {total}',
  },
  whereToReview: { es: 'Dónde repasar:', en: 'Where to review:' },
  retry: { es: 'Hacer otra vez el cuestionario', en: 'Take the quiz again' },
} satisfies Record<string, Localized>

export const FLASHCARD_TEXT = {
  intro: {
    es: 'Diga la respuesta antes de voltear la tarjeta. Las que marque para repasar vuelven al final de la ronda.',
    en: 'Say the answer before you flip the card. The ones you mark for review come back at the end of the round.',
  },
  saved: {
    es: 'Tarjetas que ya sabe: {known} de {total}',
    en: 'Cards you know: {known} of {total}',
  },
  position: {
    es: 'Ronda {round}, tarjeta {position} de {total}',
    en: 'Round {round}, card {position} of {total}',
  },
  showBack: { es: 'Ver la respuesta', en: 'Show the answer' },
  showFront: { es: 'Ver la pregunta', en: 'Show the question' },
  known: { es: 'La sabía', en: 'I knew it' },
  again: { es: 'Repasar otra vez', en: 'Review again' },
  finished: {
    es: 'Terminó: ya sabe las {total} tarjetas.',
    en: 'All done: you know all {total} cards.',
  },
  restart: { es: 'Empezar de nuevo', en: 'Start over' },
} satisfies Record<string, Localized>
