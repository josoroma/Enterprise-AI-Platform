import type { Localized } from '@/lib/i18n/types'

/** The state of what the reader left out of a lab: a piece, a change, a tool. */
export const OFF = 'off'

/** For Motion, when the reader asked for less of it. */
export const STILL_TRANSITION = { duration: 0 } as const

export const LAB_TEXT = {
  kind: { es: 'Laboratorio', en: 'Lab' },
  reading: { es: 'Lo que está viendo', en: 'What you are seeing' },
  simulated: { es: 'Simulado.', en: 'Simulated.' },
  goal: { es: 'Reto', en: 'Challenge' },
  goalReached: { es: 'Reto logrado', en: 'Challenge complete' },
  back: { es: 'Paso anterior', en: 'Previous step' },
  forward: { es: 'Paso siguiente', en: 'Next step' },
  restart: { es: 'Empezar de nuevo', en: 'Start over' },
  done: { es: 'resuelto', en: 'solved' },
  /** Beside a chosen answer, for who does not see its mark. */
  isRight: { es: 'correcta', en: 'right' },
  isWrong: { es: 'incorrecta', en: 'wrong' },
  previousCase: { es: 'Caso anterior', en: 'Previous case' },
  nextCase: { es: 'Caso siguiente', en: 'Next case' },
  caseOf: {
    es: 'Caso {at} de {total}, resueltos: {done}',
    en: 'Case {at} of {total}, solved: {done}',
  },
  /** Gives an answer with a slider, which nobody answers by passing over it. */
  guess: { es: 'Responder con este valor', en: 'Answer with this value' },
  play: { es: 'Reanudar la animación', en: 'Resume the animation' },
  pause: { es: 'Pausar la animación', en: 'Pause the animation' },
} satisfies Record<string, Localized>
