// @vitest-environment jsdom
import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { BoundaryTrainerLab } from '@/components/labs/boundary-trainer-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import {
  BOUNDARY_TRAINER_TEXT as TEXT,
  LAYOUTS,
} from '@/lib/labs/boundary-trainer/constants'
import { placePoint } from '@/lib/labs/boundary-trainer/plot'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { BoundaryTrainerSpec } from '@/lib/labs/schema'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const motion = vi.hoisted(() => ({ still: true }))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(stubBrowser)
afterEach(() => {
  motion.still = true
})

const one = labSample(
  'boundary-trainer',
  'learning-from-data',
  'rule-from-examples',
)
const two = labSample(
  'boundary-trainer',
  'learning-from-data',
  'missing-examples',
)

const show = (spec: BoundaryTrainerSpec, locale: Locale = 'en') => {
  render(<BoundaryTrainerLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  return {
    user,
    // jsdom has no container queries, so both drawings are there.
    drawing: () => {
      const [plot] = screen.getAllByRole('img')
      if (!plot) throw new Error('There is no drawing')
      return plot
    },
    /** The examples as buttons, over the phone's drawing. */
    plane: () => {
      const [plane] = screen.getAllByRole('toolbar')
      if (!plane) throw new Error('There are no examples to change')
      return plane
    },
    score: (name: string) =>
      screen.getByText(name, { selector: 'dt' }).nextElementSibling
        ?.textContent,
    slider: () => screen.getByRole('slider', { name: TEXT.step[locale] }),
    next: () =>
      user.click(
        screen.getByRole('button', { name: LAB_TEXT.forward[locale] }),
      ),
    toStep: (step: number) =>
      fireEvent.change(screen.getByRole('slider'), {
        target: { value: String(step) },
      }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    isMet: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
  }
}

const example = (plane: HTMLElement, firmness: string) =>
  within(plane).getByRole('button', { name: new RegExp(`: ${firmness}\\. `) })

describe.each(LOCALES)('BoundaryTrainerLab in %s', (locale) => {
  it.each([
    ['the first use', one],
    ['the missing group', two],
  ])('is complete before scripts run: %s', (_, spec) => {
    const html = renderToString(
      <BoundaryTrainerLab spec={spec} locale={locale} />,
    )
    const page = new DOMParser().parseFromString(html, 'text/html')
    for (const text of [
      spec.classes.yes[locale],
      spec.axes.x.label[locale],
      TEXT.history[locale],
      TEXT.simulated[locale],
      TEXT[spec.missing ? 'taskMissing' : 'task'][locale],
    ])
      expect(page.body.textContent).toContain(text)
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('goes from the start to the goal with the examples alone', async () => {
    const lab = show(one, locale)
    expect(lab.score(TEXT.examples[locale])).toContain('3 ')
    expect(lab.score(TEXT.fresh[locale])).toBe(TEXT.untried[locale])
    for (const right of [6, 10, 11, 13, 13, 14]) {
      await lab.next()
      expect(lab.score(TEXT.examples[locale])).toMatch(`${right} `)
    }
    await lab.user.click(screen.getByRole('switch'))
    expect(lab.score(TEXT.fresh[locale])).toMatch(/^4 /)
    expect(lab.isMet()).toBe(false)

    for (const firmness of ['5.2', '5.9', '6.1'])
      await lab.user.click(example(lab.plane(), firmness))
    expect(lab.score(TEXT.examples[locale])).toMatch(/^3 /)
    for (let step = 0; step < 4; step++) await lab.next()
    expect(lab.isMet()).toBe(false)
    await lab.next()
    expect(lab.isMet()).toBe(true)
    expect(lab.score(TEXT.examples[locale])).toMatch(/^11 /)
    expect(lab.score(TEXT.fresh[locale])).toMatch(/^3 /)

    await lab.user.click(
      screen.getByRole('button', { name: TEXT.putBack[locale] }),
    )
    expect(lab.score(TEXT.examples[locale])).toMatch(/^3 /)
    expect(lab.isMet()).toBe(true)
  })

  it('is right for both groups once it trains with both', async () => {
    const lab = show(two, locale)
    const [first, label] = [two.missing?.first, two.missing?.label].map(
      (name) => name?.[locale] ?? '',
    )
    expect(lab.score(first ?? '')).toMatch(/^14 /)
    expect(lab.score(label ?? '')).toMatch(/^0 /)
    expect(screen.queryByRole('toolbar')).toBeNull()
    lab.toStep(30)
    expect(lab.score(label ?? '')).toMatch(/^0 /)
    expect(lab.isMet()).toBe(false)
    await lab.user.click(
      screen.getByRole('radio', { name: two.missing?.both?.[locale] }),
    )
    expect(lab.slider().getAttribute('aria-valuetext')).toContain('0')
    lab.toStep(11)
    expect(lab.isMet()).toBe(false)
    await lab.next()
    expect(lab.score(first ?? '')).toMatch(/^14 /)
    expect(lab.score(label ?? '')).toMatch(/^4 /)
    expect(lab.isMet()).toBe(true)
  })
})

describe('handling the examples', () => {
  it('gives a tap on the plot to the nearest example', () => {
    const lab = show(one)
    const { narrow } = LAYOUTS
    // The drawing at twice its size, away from the corner of the page.
    const plane = lab.plane()
    plane.getBoundingClientRect = () =>
      new DOMRect(40, 30, narrow.width * 2, narrow.height * 2)
    const tap = (x: number, y: number) => {
      const place = placePoint({ x, y }, one.axes, narrow.box)
      fireEvent.click(plane, {
        clientX: 40 + 2 * place.x,
        clientY: 30 + 2 * place.y,
      })
    }
    tap(5.8, 13.1)
    expect(example(plane, '5.9').getAttribute('aria-label')).toContain(
      'Changed label: Not yet.',
    )
    expect(lab.reading()).toContain('Labels changed: 1.')
    tap(5.9, 12.9)
    expect(lab.reading()).toContain('The line starts')
    tap(11, 16)
    expect(lab.reading()).toContain('The line starts')
  })

  it('shows the measures of the example the mouse points at', () => {
    const lab = show(one)
    const plane = lab.plane()
    const { width, height, box } = LAYOUTS.narrow
    plane.getBoundingClientRect = () => new DOMRect(0, 0, width, height)
    const place = placePoint({ x: 10.4, y: 11.1 }, one.axes, box)
    const point = (pointerType: string) =>
      fireEvent(
        plane,
        Object.assign(
          new MouseEvent('pointermove', {
            bubbles: true,
            clientX: place.x,
            clientY: place.y,
          }),
          { pointerType },
        ),
      )
    const measures = 'Firmness (kg): 10.4. Sweetness (°Brix): 11.1.'
    point('touch')
    expect(screen.queryByText(measures, { exact: false })).toBeNull()
    point('mouse')
    expect(screen.getByText(measures).nextElementSibling?.textContent).toBe(
      'Label: Not yet.',
    )
  })

  it('needs one tab stop, the arrow keys and Enter', async () => {
    const lab = show(one)
    const plane = lab.plane()
    const focused = () => document.activeElement?.getAttribute('aria-label')
    await lab.user.tab()
    expect(focused()).toContain('Firmness (kg): 3.2.')
    await lab.user.keyboard('{ArrowRight}{ArrowDown}')
    expect(focused()).toContain('Firmness (kg): 4.1.')
    await lab.user.keyboard('{ArrowLeft}{ArrowUp}{ArrowUp}')
    expect(focused()).toContain('Firmness (kg): 3.2.')
    await lab.user.keyboard('{End}')
    expect(focused()).toContain('Firmness (kg): 10.4.')
    await lab.user.keyboard('{Enter}')
    expect(focused()).toContain('Changed label: Ready to sell.')
    await lab.user.keyboard(' ')
    expect(focused()).toContain('Label: Not yet.')
    expect(
      within(plane)
        .getAllByRole('button')
        .filter((item) => item.tabIndex === 0),
    ).toHaveLength(1)
  })

  it('keeps the button that puts the labels back when there are none', async () => {
    const lab = show(one)
    const button = screen.getByRole('button', { name: TEXT.putBack.en })
    expect(button.getAttribute('aria-disabled')).toBe('true')
    await lab.user.click(example(lab.plane(), '8.9'))
    expect(button.getAttribute('aria-disabled')).not.toBe('true')
    await lab.user.click(button)
    expect(document.activeElement).toBe(button)
    expect(button.getAttribute('aria-disabled')).toBe('true')
  })
})

describe('the drawing', () => {
  const lineOf = (drawing: HTMLElement) =>
    drawing.querySelector('path.stroke-3')?.getAttribute('d')

  it('says what it shows', async () => {
    const lab = show(one)
    expect(lab.drawing().getAttribute('aria-label')).toContain(
      'Examples: 3 of 14 on the correct side.',
    )
    await lab.next()
    expect(lab.drawing().getAttribute('aria-label')).toContain('6 of 14')
    expect(
      screen.getByRole('img', {
        name: /^Right at each step, from 0 to 1: 3, 6/,
      }),
    ).toBeTruthy()
  })

  it('puts a ring on the ones on the wrong side and on no other', async () => {
    const lab = show(one)
    const rings = () =>
      lab.drawing().querySelectorAll('circle.stroke-destructive.opacity-100')
    // Each one is in both sizes of the drawing.
    expect(rings()).toHaveLength(2 * 11)
    await lab.next()
    expect(rings()).toHaveLength(2 * 8)
    lab.toStep(6)
    expect(rings()).toHaveLength(0)
  })

  it('shows the earlier lines of a jump once the line is past them', async () => {
    motion.still = false
    const lab = show(one)
    const dashed = () =>
      lab.drawing().querySelectorAll('path.opacity-45, path.opacity-25')
    lab.toStep(6)
    expect(dashed()).toHaveLength(0)
    // Two in each size of the drawing.
    await waitFor(() => expect(dashed()).toHaveLength(4), { timeout: 3000 })
  })

  it('is at its place at once when motion is reduced', async () => {
    const lab = show(one)
    const before = lineOf(lab.drawing())
    await lab.next()
    const after = lineOf(lab.drawing())
    expect(after).not.toBe(before)
    await act(() => new Promise((done) => setTimeout(done, 60)))
    expect(lineOf(lab.drawing())).toBe(after)
  })

  it('turns the line to its place, and what it says does not wait', async () => {
    motion.still = false
    const lab = show(one)
    const before = lineOf(lab.drawing())
    lab.toStep(6)
    expect(lab.reading()).toContain('The line gets all 14')
    expect(lineOf(lab.drawing())).toBe(before)
    await waitFor(
      () => expect(lab.score(TEXT.examples.en)).toBe('14 of 14 right'),
      {
        timeout: 3000,
      },
    )
    expect(lineOf(lab.drawing())).not.toBe(before)
  })
})

describe('an agent', () => {
  it('finds every control by name and reaches the goal', async () => {
    const agent = createAgent()
    const lab = show(two)
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()

    const { ok, error } = await agent.act({
      steps: [
        { ref: 'Train with', action: 'setValue', args: ['both'] },
        { ref: 'Step', action: 'setValue', args: [12] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(lab.isMet()).toBe(true)
  })
})
