// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { SortingTrayLab } from '@/components/labs/sorting-tray-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  FRAMES,
  OUTSIDE,
  SORTING_TRAY_TEXT,
} from '@/lib/labs/sorting-tray/constants'
import { layTray } from '@/lib/labs/sorting-tray/geometry'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const rings = labSample('sorting-tray', 'what-is-ai')
const stages = labSample('sorting-tray', 'ml-lifecycle')
const columns = labSample('sorting-tray', 'securing-ai-systems')
const SPECS = [rings, stages, columns]

beforeAll(stubBrowser)
afterEach(() => {
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

const show = (spec: typeof rings, locale: Locale = 'en') => {
  const { container } = render(<SortingTrayLab spec={spec} locale={locale} />)
  const at = (selector: string): HTMLElement => {
    const found = container.querySelector<HTMLElement>(selector)
    if (!found) throw new Error(`Nothing matches ${selector}`)
    return found
  }
  const labels = new Map([
    ...spec.groups.map(({ id, label }) => [id, label[locale]] as const),
    ...(spec.outside ? [[OUTSIDE, spec.outside[locale]] as const] : []),
  ])
  // jsdom has no container queries, so both drawings are there. A phone's is
  // the first one.
  const tray = () => {
    const [narrow] = screen.getAllByRole('group', {
      name: new RegExp(`^${SORTING_TRAY_TEXT.tray[locale]}`),
    })
    if (!narrow) throw new Error('There is no tray')
    return narrow
  }
  return {
    user: userEvent.setup(),
    tray,
    place: (id: string) => at(`svg [data-place="${id}"] > path[role="button"]`),
    placed: () => within(tray()).queryAllByRole('button', { name: /^\d+ / }),
    tile: (number: number) =>
      within(tray()).getByRole('button', { name: new RegExp(`^${number} `) }),
    label: (id: string) => labels.get(id) ?? '',
    hand: () =>
      at('[data-grip]').parentElement?.querySelector('p')?.textContent,
    /** The line a screen reader hears, at the end of the lab. */
    reading: () =>
      screen
        .getByText(LAB_TEXT.reading[locale])
        .parentElement?.querySelector('[aria-live=polite]')?.textContent,
    button: (text: { es: string; en: string }) =>
      screen.getByRole('button', { name: text[locale] }),
  }
}

describe.each(SPECS)('a tray in $layout', (spec) => {
  const toPlace = spec.cards.filter(({ id }) => id !== spec.example)

  it.each(LOCALES)('is complete before scripts run, %s', (locale) => {
    const html = renderToString(<SortingTrayLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html')
    const text = page.body.textContent
    for (const line of [
      SORTING_TRAY_TEXT.title[locale],
      spec.task[locale],
      toPlace[0]?.text[locale] ?? '',
    ])
      expect(text).toContain(line)
    expect(text).toContain(
      fillText(SORTING_TRAY_TEXT.goal[locale], { n: spec.cards.length }),
    )
    const drawings = page.querySelectorAll('svg[role=group]')
    const widths = [...drawings].map((svg) =>
      svg.getAttribute('viewBox')?.split(' ').at(2),
    )
    expect(widths).toEqual(['310', '640'])
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('can be reached with Tab, one place after another', async () => {
    const { user, tray } = show(spec)
    const stops: (string | null | undefined)[] = []
    for (let i = 0; i < 30; i += 1) {
      await user.tab()
      const stop = document.activeElement
      if (stop && tray().contains(stop))
        stops.push(stop.parentElement?.getAttribute('data-place'))
    }
    const places = [
      ...(spec.outside ? [OUTSIDE] : []),
      ...spec.groups.map(({ id }) => id),
    ]
    expect(stops.slice(0, places.length)).toEqual(places)
  })

  it.each(LOCALES)('is sorted with the keyboard alone, %s', async (locale) => {
    const { user, place, hand, reading } = show(spec, locale)
    for (const [index, card] of toPlace.entries()) {
      expect(hand()).toContain(card.text[locale])
      place(card.group).focus()
      await user.keyboard(index % 2 === 0 ? '{Enter}' : ' ')
      expect(reading()).toContain(card.reason[locale])
      // The place keeps the focus, ready for the next card.
      expect(document.activeElement).toBe(place(card.group))
    }
    const done = screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)
    expect(done.parentElement?.textContent).toContain(spec.finding[locale])
    expect(reading()).not.toContain(spec.finding[locale])
  })
})

it('ends with the right number of cards in each place', async () => {
  const { user, tray, place } = show(rings)
  for (const card of rings.cards.filter(({ id }) => id !== rings.example))
    await user.click(place(card.group))
  expect(tray().getAttribute('aria-label')).toBe(
    'Cards in each place. A circle also counts the ones in the circles inside it. Ordinary program: 1. AI: 7. Machine learning: 6. Deep learning: 4. Generative AI: 2.',
  )
})

it('takes a double press as one, so no card is tried unread', async () => {
  const { user, place, placed, hand, reading } = show(stages)
  await user.dblClick(place('prepare'))
  expect(placed()).toHaveLength(1)
  expect(hand()).toContain(stages.cards[1]?.text.en)
  expect(reading()).toContain(stages.cards[0]?.reason.en)
})

it('explains a wrong place and leaves the card in hand', async () => {
  const { user, place, placed, hand, reading } = show(stages)
  await user.click(place('prepare'))
  const card = stages.cards[1]
  const miss = card?.nearMisses?.[0]
  if (!card || !miss) throw new Error('The sample has no near miss')
  await user.click(place(miss.group))
  expect(reading()).toBe(`${miss.why.en} ${SORTING_TRAY_TEXT.inHand.en}`)
  expect(hand()).toContain(card.text.en)
  expect(placed()).toHaveLength(1)
})

it('says that a wider ring is right, but not the smallest', async () => {
  const { user, place, reading, hand } = show(rings)
  await user.click(place(OUTSIDE))
  await user.click(place('ai'))
  const before = hand()
  await user.click(place('ai'))
  expect(reading()).toBe(SORTING_TRAY_TEXT.deeper.en)
  expect(hand()).toBe(before)
})

it('shows the back of a card once it is placed', async () => {
  const { user, place, tile } = show(stages)
  await user.click(place('prepare'))
  expect(tile(1).getAttribute('aria-label')).toBe(
    `1 ${stages.cards[0]?.back?.en}. ${stages.cards[0]?.text.en}. ${stages.groups[0]?.label.en}.`,
  )
})

it('sets the cards that prove AWS’s part apart from the rest', async () => {
  const audit = labSample('sorting-tray', 'compliance-on-aws')
  const { user, place, tile } = show(audit)
  for (const { group } of audit.cards.slice(0, 3))
    await user.click(place(group))
  const fill = (number: number) =>
    tile(number).nextElementSibling?.querySelector('rect')?.classList.item(0)
  expect(fill(1)).toBe('fill-foreground/80')
  expect(fill(2)).toBe('fill-foreground/80')
  expect(fill(3)).toBe('fill-card')
})

it('reads a placed card again and keeps the one in hand', async () => {
  const { user, place, tile, reading, hand } = show(columns, 'es')
  await user.click(place('aws'))
  await user.click(place('aws'))
  const before = hand()
  await user.click(tile(1))
  expect(tile(1).getAttribute('aria-pressed')).toBe('true')
  expect(tile(2).getAttribute('aria-pressed')).toBe('false')
  expect(reading()).toContain(columns.cards[0]?.text.es)
  expect(reading()).toContain(columns.cards[0]?.reason.es)
  expect(hand()).toBe(before)
})

it('leaves a card for later until it is the only one', async () => {
  const { user, place, hand, button } = show(columns)
  await user.click(button(SORTING_TRAY_TEXT.later))
  expect(hand()).toContain(columns.cards[1]?.text.en)
  for (const card of columns.cards.slice(1)) await user.click(place(card.group))
  expect(hand()).toContain(columns.cards[0]?.text.en)
  const later = button(SORTING_TRAY_TEXT.later)
  expect(later.getAttribute('aria-disabled')).toBe('true')
  await user.click(later)
  expect(hand()).toContain(columns.cards[0]?.text.en)
})

it('starts over, and its button does not lose the focus', async () => {
  const { user, place, placed, hand, reading, button } = show(rings)
  const restart = () => button(LAB_TEXT.restart)
  expect(restart().getAttribute('aria-disabled')).toBe('true')
  const start = reading()
  await user.click(place(OUTSIDE))
  expect(placed()).toHaveLength(2)
  restart().focus()
  await user.keyboard('{Enter}')
  expect(placed()).toHaveLength(1)
  expect(hand()).toContain(rings.cards[0]?.text.en)
  expect(reading()).toBe(start)
  expect(document.activeElement).toBe(restart())
})

it('has nothing to place once the line is empty', async () => {
  const { user, place, reading, tile } = show(stages)
  for (const card of stages.cards) await user.click(place(card.group))
  screen.getByText(SORTING_TRAY_TEXT.empty.en)
  const before = reading()
  expect(place('train').getAttribute('aria-disabled')).toBe('true')
  await user.click(place('train'))
  expect(reading()).toBe(before)
  await user.click(tile(3))
  expect(reading()).toContain(stages.cards[2]?.text.en)
  // The goal, which stays, says why it worked.
  screen.getByText(stages.finding.en, { exact: false })
})

it('never covers the next card with the one on its way', async () => {
  // The hand and the drawing need a size for a card to fly between them.
  vi.spyOn(Element.prototype, 'getBoundingClientRect').mockReturnValue(
    new DOMRect(0, 0, 310, 400),
  )
  const { user, place, tile } = show(stages)
  await user.click(place('prepare'))
  const tray = layTray(
    stages,
    { placed: stages.cards.slice(0, 1).map(({ id }) => id), waiting: [] },
    'en',
    FRAMES.narrow,
  )
  const [card] = tray.cards
  // What takes a press is in its place from the start, and stands still.
  expect(tile(1).getAttribute('x')).toBe(String(card?.x))
  expect(tile(1).getAttribute('y')).toBe(String(card?.y))
  expect(tile(1).closest('[style]')).toBeNull()
  // What flies takes none.
  const flying = tile(1).nextElementSibling
  expect(flying?.getAttribute('style')).toContain('transform')
  expect(flying?.getAttribute('class')).toContain('pointer-events-none')
})

describe('dragging the card', () => {
  /** Presses the card, moves over a place and, at the end, lets go there. */
  const drag = async (
    lab: ReturnType<typeof show>,
    over: Element | null,
    { end = 'pointerup', type = 'mouse', from = '[data-grip]' } = {},
  ) => {
    document.elementFromPoint = () => over
    Element.prototype.setPointerCapture = () => {}
    Element.prototype.releasePointerCapture = () => {}
    Element.prototype.hasPointerCapture = () => true
    const card = document.querySelector(from)
    if (!card) throw new Error('There is no card to drag')
    const send = async (name: string, y: number) => {
      const event = new PointerEvent(name, {
        bubbles: true,
        cancelable: true,
        pointerId: 1,
        pointerType: type,
        isPrimary: true,
        button: name === 'pointermove' ? -1 : 0,
        buttons: name === 'pointerup' ? 0 : 1,
        clientX: 20,
        clientY: y,
      })
      await act(async () => {
        card.dispatchEvent(event)
        await new Promise((resolve) => setTimeout(resolve, 40))
      })
    }
    await send('pointerdown', 20)
    await send('pointermove', 60)
    await send('pointermove', 120)
    const ghost = document.querySelector('.fixed')?.textContent ?? null
    if (end === 'Escape') await lab.user.keyboard('{Escape}')
    else await send(end, 120)
    return ghost
  }

  it('puts it in the place under the pointer', async () => {
    const lab = show(stages)
    const ghost = await drag(lab, lab.place('prepare'))
    expect(ghost).toContain(stages.cards[0]?.text.en)
    expect(lab.placed()).toHaveLength(1)
    expect(document.querySelector('.fixed')).toBeNull()
  })

  it('puts it back when it is released anywhere else', async () => {
    const lab = show(stages)
    const before = lab.reading()
    await drag(lab, document.body)
    expect(lab.placed()).toHaveLength(0)
    expect(lab.reading()).toBe(before)
    await drag(lab, lab.place('prepare'), { end: 'pointercancel' })
    expect(lab.placed()).toHaveLength(0)
  })

  it('puts it back when the reader presses Escape', async () => {
    const lab = show(stages)
    const before = lab.reading()
    await drag(lab, lab.place('prepare'), { end: 'Escape' })
    expect(document.querySelector('.fixed')).toBeNull()
    expect(lab.placed()).toHaveLength(0)
    expect(lab.reading()).toBe(before)
  })

  it('leaves a finger on the text free to scroll the page', async () => {
    const lab = show(stages)
    const text = { type: 'touch', from: '[data-grip] + div' }
    expect(await drag(lab, lab.place('prepare'), text)).toBeNull()
    expect(lab.placed()).toHaveLength(0)
    const grip = { type: 'touch' }
    expect(await drag(lab, lab.place('prepare'), grip)).not.toBeNull()
    expect(lab.placed()).toHaveLength(1)
  })
})

it('gives every control a name an agent can use', async () => {
  const agent = createAgent()
  const { hand } = show(columns)
  for (const { label, component, ref } of agent.snapshot())
    expect(label, `${component} ${ref}`).toBeTruthy()
  const { ok, error } = await agent.act({
    steps: [{ ref: SORTING_TRAY_TEXT.later.en, action: 'press', args: [] }],
  })
  expect(ok, error?.message).toBe(true)
  expect(hand()).toContain(columns.cards[1]?.text.en)
})
