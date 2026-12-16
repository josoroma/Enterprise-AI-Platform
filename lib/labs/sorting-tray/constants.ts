import type { Transition } from 'motion/react'

import type { Localized } from '@/lib/i18n/types'
import type {
  CardView,
  Frame,
  Layout,
  ZoneTone,
} from '@/lib/labs/sorting-tray/types'

/** The place outside every ring, as the cards name it. */
export const OUTSIDE = 'outside'

/** The task is in the settings, because it says what to look at. */
export const SORTING_TRAY_TEXT = {
  title: { es: 'Cada cosa en su lugar', en: 'Everything in its place' },
  cardOf: { es: 'Tarjeta {at} de {total}', en: 'Card {at} of {total}' },
  later: { es: 'Dejar para después', en: 'Leave for later' },
  empty: {
    es: 'Elija una tarjeta de la bandeja para volver a leerla.',
    en: 'Choose a card in the tray to read it again.',
  },
  start: {
    es: 'Tiene {n} tarjetas. Lea la primera y elija su lugar.',
    en: 'You have {n} cards. Read the first one and choose its place.',
  },
  startExample: {
    es: 'La tarjeta {number} ya está en su lugar, como ejemplo. {reason} Le quedan {n}.',
    en: 'Card {number} is already in its place, as an example. {reason} You have {n} left.',
  },
  left: {
    es: 'Esa tarjeta pasa al final. Lea esta y elija su lugar.',
    en: 'That card goes to the end of the line. Read this one and choose its place.',
  },
  placed: { es: 'Tarjeta {number}: {group}.', en: 'Card {number}: {group}.' },
  inHand: {
    es: 'La tarjeta sigue en su mano.',
    en: 'The card is still in your hand.',
  },
  notHere: {
    es: 'Ese no es su lugar. Vuelva a leer la tarjeta y las instrucciones.',
    en: 'That is not its place. Read the card and the instructions again.',
  },
  /** In rings, what to look for is written in each one, not in the task. */
  notHereInRings: {
    es: 'Ese no es su lugar. Vuelva a leer la tarjeta y compárela con lo que dice cada círculo.',
    en: 'That is not its place. Read the card again and compare it with what each circle says.',
  },
  deeper: {
    es: 'La tarjeta sí pertenece a ese círculo, pero también entra en uno más pequeño.',
    en: 'The card does belong in that circle, but it also fits in a smaller one.',
  },
  around: {
    es: 'La tarjeta también está en cada círculo que la rodea: {rings}.',
    en: 'The card is also inside every circle around it: {rings}.',
  },
  goal: {
    es: 'Ponga las {n} tarjetas en su lugar.',
    en: 'Put the {n} cards in their places.',
  },
  tray: { es: 'Tarjetas en cada lugar.', en: 'Cards in each place.' },
  trayOfRings: {
    es: 'Tarjetas en cada lugar. Un círculo también cuenta las de los círculos que tiene dentro.',
    en: 'Cards in each place. A circle also counts the ones in the circles inside it.',
  },
  count: { es: 'Tarjetas: {n}', en: 'Cards: {n}' },
  stage: { es: 'Etapa {at} de {total}', en: 'Stage {at} of {total}' },
  inside: { es: 'Dentro de {ring}', en: 'Inside {ring}' },
  outside: { es: 'Fuera de los círculos', en: 'Outside the circles' },
} satisfies Record<string, Localized>

/**
 * A card is 54 units tall in the narrow drawing, which is 44px in a window
 * 320px wide, and its text is 14.5 units, which is 12px there.
 */
export const FRAMES = {
  narrow: {
    size: 'narrow',
    width: 310,
    rim: 7,
    gap: 8,
    pad: 9,
    ringStep: 8,
    point: 9,
    label: { size: 15.5, leading: 18 },
    hint: { size: 14.5, leading: 17 },
    card: { height: 54, size: 14.5, leading: 16, margin: 28 },
  },
  wide: {
    size: 'wide',
    width: 640,
    rim: 9,
    gap: 8,
    pad: 11,
    ringStep: 10,
    point: 16,
    label: { size: 15.5, leading: 18 },
    hint: { size: 13.5, leading: 16 },
    card: { height: 52, size: 13.5, leading: 15, margin: 27 },
  },
} satisfies Record<string, Frame>

/** Lines of text a placed card has room for. */
export const CARD_LINES = 3

/** Half the size of the cross or the arrow on the edge of a place. */
export const MARK_RADIUS = 11

/** Below the number of a card that has just found its place. */
export const CHECK_PATH = 'M-4.5 0 -1.5 3 4.5 -3.5'

/** `deeper` points down, where the smaller rings are. */
export const MARK_PATHS = {
  wrong: 'M-3.5 -3.5 3.5 3.5M3.5 -3.5 -3.5 3.5',
  deeper: 'M0 -5V4.5M-4 .5 0 4.5 4 .5',
}

/** Rings are see-through, so each one is darker than the one around it. */
export const ZONE_FILLS: Record<Layout, string> = {
  columns: 'fill-muted',
  stages: 'fill-signal/10',
  rings: 'fill-signal/8',
}

export const ZONE_STROKES: Record<ZoneTone, string> = {
  idle: 'stroke-foreground/50',
  wrong: 'stroke-destructive stroke-2 [stroke-dasharray:6_4]',
  deeper: 'stroke-signal stroke-2 [stroke-dasharray:6_4]',
  right: 'stroke-success stroke-2',
  open: 'stroke-signal stroke-2',
  over: 'stroke-signal stroke-[2.5]',
}

export const CARD_STROKES: Record<CardView['tone'], string> = {
  idle: 'stroke-foreground/50',
  right: 'stroke-success stroke-2',
  open: 'stroke-signal stroke-2',
}

/** The strip with the number, which is `background` on the filled ones. */
export const CARD_STRIPS: Record<CardView['tone'], string> = {
  idle: 'fill-foreground/10',
  right: 'fill-success',
  open: 'fill-signal',
}

export const MOVE_TRANSITION: Transition = { duration: 0.35, ease: 'easeInOut' }

/** A card lands, narrows to its edge and opens again on its back. */
export const TURN = {
  scaleX: [1, 1, 0, 1],
  front: [1, 1, 0, 0],
  back: [0, 0, 1, 1],
}
export const TURN_TRANSITION: Transition = {
  duration: 0.8,
  times: [0, 0.5, 0.75, 1],
  ease: 'linear',
}
export const FACE_TRANSITION: Transition = {
  duration: 0.8,
  times: [0, 0.74, 0.76, 1],
  ease: 'linear',
}

/** A card that does not belong: there, two shakes and back to the hand. */
export const MISS_SHAKE = [0, -4, 4, -4, 4, 0]
export const MISS_TRANSITION: Transition = {
  duration: 1,
  times: [0, 0.32, 0.39, 0.46, 0.53, 0.6, 0.66, 1],
  ease: 'easeInOut',
}

/** Where the pointer holds a dragged card, in pixels from its corner. */
export const DRAG_GRIP = { x: 20, y: 27 }
