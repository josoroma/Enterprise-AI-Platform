// @vitest-environment jsdom
import { act, render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { EmbeddingMapLab } from '@/components/labs/embedding-map-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  EMBEDDING_MAP_TEXT,
  MAP,
  MAP_ARTICLES,
  MAP_QUESTIONS,
  TOPIC_ORDER,
} from '@/lib/labs/embedding-map/constants'
import { placeArrow } from '@/lib/labs/embedding-map/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('embedding-map', 'tokens-and-embeddings')

const motion = vi.hoisted(() => ({ still: false }))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(stubBrowser)
afterEach(() => {
  motion.still = false
})

const open = (locale: Locale, neighbors = spec.neighbors) => {
  render(<EmbeddingMapLab spec={{ ...spec, neighbors }} locale={locale} />)
  return userEvent.setup()
}

const tip = (locale: Locale): HTMLElement =>
  screen.getByRole('slider', { name: EMBEDDING_MAP_TEXT.tip[locale] })

const drawing = (): HTMLElement => screen.getByRole('img')

const picture = (): string => drawing().getAttribute('aria-label') ?? ''

/** The part of the lab a reader taps to point the arrow there. */
const plane = (): HTMLElement => {
  const parent = drawing().parentElement
  if (!parent) throw new Error('The drawing is not on the map')
  return parent
}

/** The article numbers on a filled circle, from lowest to highest. */
const lit = (): number[] =>
  [...drawing().querySelectorAll('g:has(circle.fill-signal)')]
    .map((dot) => Number(dot.textContent))
    .filter((number) => number > 0)

/** The article numbers in the results, in order. */
const found = (): number[] =>
  within(screen.getByRole('table'))
    .queryAllByRole('rowheader')
    .map((cell) => parseInt(cell.textContent ?? '', 10))

const goalMet = (locale: Locale): HTMLElement | null =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`)

const ask = (id: string, locale: Locale): HTMLElement =>
  screen.getByRole('radio', {
    name: MAP_QUESTIONS.find((item) => item.id === id)?.text[locale],
  })

describe.each(LOCALES)('EmbeddingMapLab in %s', (locale) => {
  const byWords = { name: EMBEDDING_MAP_TEXT.words[locale] }
  const byMeaning = { name: EMBEDDING_MAP_TEXT.meaning[locale] }

  it('is complete before any script runs', () => {
    const html = renderToString(<EmbeddingMapLab spec={spec} locale={locale} />)
    for (const { title } of MAP_ARTICLES) expect(html).toContain(title[locale])
    for (const { text } of MAP_QUESTIONS) expect(html).toContain(text[locale])
  })

  it('lists the articles nearest to the question a reader picks', async () => {
    const user = open(locale)
    expect(found()).toEqual([8, 7, 9])
    await user.click(ask('arrival', locale))
    expect(found()).toEqual([5, 6, 4])
    expect(ask('arrival', locale).getAttribute('aria-checked')).toBe('true')
    expect(picture()).toContain('52°')
  })

  it('lights on the map the articles it lists', async () => {
    const user = open(locale, 5)
    expect(found()).toHaveLength(5)
    expect(lit()).toEqual(found().sort((a, b) => a - b))
    await user.click(screen.getByRole('radio', byWords))
    expect(lit()).toEqual([])
    await user.click(ask('arrival', locale))
    expect(lit()).toEqual([2, 3, 7])
  })

  it('puts the questions next to the map they change', () => {
    open(locale)
    const [questions, mode] = screen.getAllByRole('radiogroup')
    const [, direction, length] = screen.getAllByRole('slider')
    const parts = [
      drawing(),
      questions,
      mode,
      screen.getByRole('table'),
      direction,
      length,
    ]
    parts.slice(1).forEach((part, index) => {
      const before = parts[index]
      if (!part || !before) throw new Error('A part of the lab is missing')
      expect(before.compareDocumentPosition(part)).toBe(
        Node.DOCUMENT_POSITION_FOLLOWING,
      )
    })
  })

  it('finds different articles by words than by meaning', async () => {
    const user = open(locale)
    await user.click(screen.getByRole('radio', byWords))
    expect(found()).toEqual([])
    expect(screen.getByRole('table').textContent).toContain(
      EMBEDDING_MAP_TEXT.noResults[locale],
    )
    await user.click(ask('arrival', locale))
    expect(found()).toEqual([2, 3, 7])
    await user.click(screen.getByRole('radio', byMeaning))
    expect(found()).toEqual([5, 6, 4])
  })

  it('leaves no arrow to move while it searches by words', async () => {
    const user = open(locale)
    await user.click(screen.getByRole('radio', byWords))
    expect(screen.queryAllByRole('slider')).toEqual([])
    await user.click(plane())
    expect(ask('money-back', locale).getAttribute('aria-checked')).toBe('true')
  })

  it('turns and stretches the arrow with the keyboard', async () => {
    const user = open(locale)
    act(() => tip(locale).focus())
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(tip(locale).getAttribute('aria-valuenow')).toBe('138')
    expect(tip(locale).getAttribute('aria-valuetext')).toContain('138°')
    expect(found()).toEqual([8, 9, 7])
    expect(ask('money-back', locale).getAttribute('aria-checked')).toBe('false')

    const before = screen.getByRole('table').textContent
    await user.keyboard('{ArrowDown}{ArrowDown}')
    expect(tip(locale).getAttribute('aria-valuetext')).toContain('90%')
    expect(screen.getByRole('table').textContent).toBe(before)
    expect(screen.getByText(EMBEDDING_MAP_TEXT.readLength[locale])).toBeTruthy()
  })

  it('leaves the other keys to the page', async () => {
    const user = open(locale)
    act(() => tip(locale).focus())
    await user.keyboard('{Tab}')
    expect(document.activeElement).not.toBe(tip(locale))
  })

  it('goes back to the question when a reader picks it again', async () => {
    const user = open(locale)
    act(() => tip(locale).focus())
    await user.keyboard('{Shift>}{ArrowLeft}{ArrowLeft}{/Shift}')
    expect(tip(locale).getAttribute('aria-valuenow')).toBe('98')
    await user.click(ask('money-back', locale))
    expect(tip(locale).getAttribute('aria-valuenow')).toBe('128')
  })

  it('meets the challenge where the arrow stops, not on its way', async () => {
    const user = open(locale)
    act(() => tip(locale).focus())
    await user.keyboard('{Shift>}{ArrowLeft}{ArrowLeft}{ArrowLeft}{/Shift}')
    expect(goalMet(locale)).toBeNull()
    await waitFor(() => expect(goalMet(locale)).toBeTruthy(), { timeout: 2000 })
  })
})

// utils.test.ts checks that this size is readable on a phone.
it('writes on the map at the size its constants say', () => {
  open('en')
  const sizes = [...drawing().querySelectorAll('text')].map((text) =>
    text.getAttribute('font-size'),
  )
  expect(sizes.filter((size) => size === String(MAP.fontSize))).toHaveLength(
    MAP_ARTICLES.length + TOPIC_ORDER.length,
  )
})

it('follows a finger that drags the tip, and puts it back with Escape', async () => {
  open('en')
  const handle = tip('en')
  const box = (left: number, top: number, size: number): DOMRect =>
    new DOMRect(left, top, size, size)
  plane().getBoundingClientRect = () => box(0, 0, 320)
  handle.getBoundingClientRect = () => box(238, 216, 48)

  const point = (type: string, clientX: number, clientY: number) =>
    act(async () => {
      handle.dispatchEvent(
        new PointerEvent(type, {
          bubbles: true,
          cancelable: true,
          button: type === 'pointermove' ? -1 : 0,
          buttons: type === 'pointerup' ? 0 : 1,
          pointerId: 1,
          isPrimary: true,
          clientX,
          clientY,
        }),
      )
      await new Promise((resolve) => setTimeout(resolve, 40))
    })

  // 10 px off the center of the tip: the tip must not jump to the pointer.
  await point('pointerdown', 272, 240)
  expect(handle.getAttribute('aria-valuenow')).toBe('128')
  await point('pointermove', 170, 290)
  expect(handle.getAttribute('aria-valuenow')).toBe('180')
  expect(found()).toEqual([9, 10, 8])
  // Held there, the arrow meets the challenge, and Escape does not undo that.
  await waitFor(() => expect(goalMet('en')).toBeTruthy(), { timeout: 2000 })
  await act(async () => {
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }),
    )
  })
  expect(handle.getAttribute('aria-valuenow')).toBe('128')
  expect(goalMet('en')).toBeTruthy()
  await point('pointerup', 170, 290)
  expect(handle.getAttribute('aria-valuenow')).toBe('128')
})

it('moves the arrow to the place a reader taps', async () => {
  const user = open('en')
  plane().getBoundingClientRect = () => new DOMRect(0, 0, 320, 320)
  await user.pointer({
    target: plane(),
    keys: '[MouseLeft]',
    coords: { clientX: 60, clientY: 160 },
  })
  expect(tip('en').getAttribute('aria-valuenow')).toBe('270')
})

describe('picking a question', () => {
  const goal = MAP_QUESTIONS.find(({ id }) => id === 'bitter')?.arrow
  if (!goal) throw new Error('No such question')
  const left = 50 + (50 * placeArrow(goal).x) / MAP.half
  const distance = (): number =>
    Math.abs(parseFloat(tip('en').style.left) - left)

  it('lists its articles at once and then swings the arrow there', async () => {
    const user = open('en')
    await user.click(ask('bitter', 'en'))
    expect(found()).toEqual([1, 2, 3])
    expect(distance()).toBeGreaterThan(5)
    await waitFor(() => expect(distance()).toBeLessThan(0.001), {
      timeout: 2000,
    })
  })

  it('puts the arrow there at once when motion is reduced', async () => {
    motion.still = true
    const user = open('en')
    await user.click(ask('bitter', 'en'))
    expect(distance()).toBeLessThan(0.001)
  })
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open('en')
  const controls = agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more')
  for (const { component, ref, label } of controls)
    expect(label, `${component} ${ref} has no name`).toBeTruthy()

  const { questions, mode, direction, length } = EMBEDDING_MAP_TEXT
  const result = await agent.act({
    steps: [
      {
        ref: questions.en,
        action: 'setValue',
        args: ['When will my coffee arrive?'],
      },
      { ref: direction.en, action: 'setValue', args: [90] },
      { ref: length.en, action: 'setValue', args: [60] },
      { ref: mode.en, action: 'setValue', args: ['By words'] },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  expect(found()).toEqual([2, 3, 7])
})
