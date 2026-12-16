import type { CountForms } from '@/lib/course/types'
import type { Localized } from '@/lib/i18n/types'

/** The course map's place on its page, for links from other pages. */
export const COURSE_MAP_ID = 'map'

export const COURSE_COUNTS = {
  modules: {
    one: { es: 'módulo', en: 'module' },
    other: { es: 'módulos', en: 'modules' },
  },
  ready: {
    one: { es: 'lección lista', en: 'lesson ready' },
    other: { es: 'lecciones listas', en: 'lessons ready' },
  },
} satisfies Record<string, CountForms>

export const COURSE_TEXT = {
  start: { es: 'Empezar el curso', en: 'Start the course' },
  resume: { es: 'Continuar el curso', en: 'Continue the course' },
  firstLesson: { es: 'Primera lección:', en: 'First lesson:' },
  lastLesson: {
    es: 'Última lección que abrió:',
    en: 'Last lesson you opened:',
  },
  noLessons: {
    es: 'Las lecciones están en preparación.',
    en: 'The lessons are in preparation.',
  },
  modules: { es: 'Módulos', en: 'Modules' },
  lessonsReady: { es: 'Lecciones listas', en: 'Lessons ready' },

  map: { es: 'Mapa del curso', en: 'Course map' },
  module: { es: 'Módulo', en: 'Module' },
  weight: { es: 'Peso', en: 'Weight' },
  noWeight: { es: 'Sin peso propio', en: 'No weight of its own' },
  weights: { es: 'Peso de cada área', en: 'Weight of each area' },
  barLegend: {
    es: 'El ancho de cada tramo muestra el peso de su área en el examen.',
    en: 'The width of each part shows the weight of its area in the exam.',
  },
  version: { es: 'versión', en: 'version' },

  inPreparation: { es: 'En preparación', en: 'In preparation' },
  done: { es: 'Hecha', en: 'Done' },
  minutes: { es: 'min', en: 'min' },
  of: { es: 'de', en: 'of' },
  lessonsDone: { es: 'Lecciones hechas:', en: 'Lessons done:' },
  lessons: { es: 'Lecciones', en: 'Lessons' },

  facts: { es: 'Datos para planificar', en: 'Facts to plan with' },
  source: { es: 'Fuente', en: 'Source' },
  reviewed: { es: 'Revisados el', en: 'Checked on' },

  tasks: { es: 'Qué cubre este módulo', en: 'What this module covers' },
  keepLearning: { es: 'Para seguir aprendiendo', en: 'Keep learning' },

  progress: { es: 'Su progreso', en: 'Your progress' },
  progressNote: {
    es: 'Se guarda solo en este navegador.',
    en: 'It is kept only in this browser.',
  },
  erase: { es: 'Borrar mi progreso', en: 'Erase my progress' },
  eraseQuestion: {
    es: '¿Borrar su progreso en este curso?',
    en: 'Erase your progress in this course?',
  },
  eraseWarning: {
    es: 'Se borran las lecciones hechas y sus resultados en la práctica, las tarjetas y los cuestionarios. No se puede deshacer.',
    en: 'This erases your finished lessons and your results in practice, flashcards and quizzes. It can’t be undone.',
  },
  eraseExamWarning: {
    es: 'Se borran las lecciones hechas, sus intentos del examen de práctica y sus resultados en la práctica, las tarjetas y los cuestionarios. No se puede deshacer.',
    en: 'This erases your finished lessons, your attempts at the practice exam and your results in practice, flashcards and quizzes. It can’t be undone.',
  },
  keep: { es: 'Conservarlo', en: 'Keep it' },
  erased: {
    es: 'Su progreso en este curso se borró.',
    en: 'Your progress in this course was erased.',
  },

  courseDescription: {
    es: 'Un curso gratuito para empezar desde cero, con lecciones, laboratorios y preguntas.',
    en: 'A free course for beginners, with lessons, labs and questions.',
  },
  moduleDescription: {
    es: 'Las lecciones de este módulo, en orden, y enlaces para seguir aprendiendo.',
    en: 'The lessons of this module, in order, and links to keep learning.',
  },
  examDescription: {
    es: 'Un examen de práctica con preguntas originales, repartidas según el peso de cada área. Explica cada respuesta en cuanto usted la elige y termina con un resultado por área.',
    en: 'A practice exam with original questions, divided among the areas by weight. It explains each answer as soon as you choose it, and ends with a result for each area.',
  },
  lessonDescription: {
    es: 'Una lección con ejemplos, un laboratorio para probar la idea y preguntas que explican cada respuesta.',
    en: 'A lesson with examples, a lab to try the idea in and questions that explain every answer.',
  },
} satisfies Record<string, Localized>

/** The practice exam on the page of its course. */
export const EXAM_OFFER_TEXT = {
  summary: {
    es: '{total} preguntas nuevas de todo el curso, repartidas según el peso de cada área. Cada respuesta se explica en cuanto usted la elige, y al entregar verá su resultado por área y qué lecciones repasar.',
    en: '{total} new questions on the whole course, divided among the areas by weight. Each answer is explained as soon as you choose it, and when you submit you’ll see your result for each area and which lessons to review.',
  },
  open: {
    es: 'Tiene un intento sin entregar.',
    en: 'You have an attempt you haven’t submitted.',
  },
  best: {
    es: 'Mejor resultado: {right} de {total}, {percent}.',
    en: 'Best score: {right} of {total}, {percent}.',
  },
  start: { es: 'Ir al examen de práctica', en: 'Go to the practice exam' },
  run: { es: 'Continuar el examen', en: 'Continue the exam' },
  result: { es: 'Ver su último resultado', en: 'See your last result' },
} satisfies Record<string, Localized>
