import type { Block } from '@/lib/content/schema'
import type { Localized } from '@/lib/i18n/types'

/** The parts every lesson ends with, in order. Their ids are their anchors. */
export const LESSON_PARTS = [
  'takeaways',
  'practice',
  'flashcards',
  'quiz',
  'terms',
  'sources',
] as const

export const PART_TEXT = {
  takeaways: { es: 'Para recordar', en: 'Worth remembering' },
  practice: { es: 'Práctica', en: 'Practice' },
  flashcards: { es: 'Tarjetas de repaso', en: 'Flashcards' },
  quiz: { es: 'Cuestionario', en: 'Quiz' },
  terms: { es: 'Términos de la lección', en: 'Terms in this lesson' },
  sources: { es: 'Fuentes', en: 'Sources' },
} satisfies Record<(typeof LESSON_PARTS)[number], Localized>

export const LESSON_TEXT = {
  breadcrumb: { es: 'Ubicación en el curso', en: 'Place in the course' },
  pending: { es: 'Lección por hacer', en: 'Lesson not done yet' },
  done: { es: 'Lección hecha', en: 'Lesson done' },
  objectives: {
    es: 'Al terminar podrá',
    en: 'When you finish, you will be able to',
  },
  outline: { es: 'En esta lección', en: 'In this lesson' },
  translation: { es: 'En inglés', en: 'In Spanish' },
  close: { es: 'Cerrar', en: 'Close' },
  citation: { es: 'Fuente {number}', en: 'Source {number}' },
  published: { es: 'Publicada el {day}.', en: 'Published {day}.' },
  reviewed: {
    es: 'Revisamos los datos de esta lección el {day}.',
    en: 'We last checked the facts in this lesson on {day}.',
  },
  pager: { es: 'Otras lecciones', en: 'Other lessons' },
  previous: { es: 'Lección anterior', en: 'Previous lesson' },
  next: { es: 'Siguiente lección', en: 'Next lesson' },
  courseMap: { es: 'Mapa del curso', en: 'Course map' },
} satisfies Record<string, Localized>

/** The longest word of code that a phone keeps in one line of a sentence. */
export const LONGEST_WHOLE_CODE = 24

export const CODE_TEXT = {
  /** Read before a highlighted line, which the eye sees by its color. */
  marked: { es: 'Línea resaltada: ', en: 'Highlighted line: ' },
} satisfies Record<string, Localized>

type CalloutTone = Extract<Block, { kind: 'callout' }>['tone']

export const CALLOUT_TEXT = {
  idea: { es: 'Idea', en: 'Idea' },
  careful: { es: 'Cuidado', en: 'Careful' },
  exam: { es: 'En el examen', en: 'On the exam' },
} satisfies Record<CalloutTone, Localized>

/** Icon outlines on the 24 by 24 grid of the icons in components/ui. */
export const CALLOUT_PATHS = {
  idea: 'M9.5 19.5h5M9.5 16.5c0-1.6-3-2.7-3-6.4a5.5 5.5 0 0 1 11 0c0 3.7-3 4.8-3 6.4z',
  careful: 'M12 4.5 3.5 19h17zM12 10v4M12 16.6v.1',
  exam: 'M9 5.5H6.5a1 1 0 0 0-1 1v13h13v-13a1 1 0 0 0-1-1H15M9 4h6v3H9zM9 13.5l2 2 4-4',
} satisfies Record<CalloutTone, string>
