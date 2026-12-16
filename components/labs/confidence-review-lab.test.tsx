// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { ConfidenceReviewLab } from '@/components/labs/confidence-review-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import {
  CONFIDENCE_REVIEW_TEXT as SAY,
  KINDS,
} from '@/lib/labs/confidence-review/constants'
import type { ConfidenceReviewSpec } from '@/lib/labs/confidence-review/schema'
import { LAB_TEXT } from '@/lib/labs/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const census = labSample('confidence-review', 'human-review')
const customs = labSample('confidence-review', 'data-extraction-case')

const open = (spec: ConfidenceReviewSpec, locale: Locale) => {
  render(<ConfidenceReviewLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const sliderOf = (id: string) =>
    screen.getByRole('slider', {
      name: spec.groups.find((group) => group.id === id)?.name[locale],
    })
  return {
    user,
    sliderOf,
    valueOf: (id: string) => (sliderOf(id) as HTMLInputElement).value,
    move: (id: string, value: number) =>
      fireEvent.change(sliderOf(id), { target: { value: String(value) } }),
    lookAtEach: () =>
      user.click(
        screen.getByRole('radio', {
          name: KINDS[spec.by].each[locale].replace('{some}', '50'),
        }),
      ),
    separate: () =>
      user.click(
        screen.getByRole('radio', { name: KINDS[spec.by].own[locale] }),
      ),
    use: () =>
      user.click(screen.getByRole('button', { name: SAY.use[locale] })),
  }
}

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

describe.each(LOCALES)('ConfidenceReviewLab in %s', (locale) => {
  it.each([census, customs])(
    'has the average, every group and its threshold before any script runs',
    (spec) => {
      const html = renderToString(
        <ConfidenceReviewLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html').body
      expect(page.textContent).toContain('97%')
      for (const { name } of spec.groups)
        expect(page.textContent).toContain(name[locale])
      // Each drawing at two sizes, of which a page shows one.
      expect(page.querySelectorAll('svg[role=img]')).toHaveLength(6)
    },
  )

  it.each([
    ['census', census, 'cursive', 95, 'typed', 75],
    ['customs', customs, 'origin', 100, 'value', 75],
  ] as const)(
    'takes the %s from start to goal',
    async (_, spec, hidden, high, big, low) => {
      const lab = open(spec, locale)
      await lab.use()
      expect(isMet(locale)).toBe(false)
      expect(reading(locale)).toContain(
        spec.groups.find(({ id }) => id === hidden)?.harm?.[locale],
      )
      await lab.lookAtEach()
      await lab.separate()
      lab.move(hidden, high)
      await lab.use()
      expect(isMet(locale)).toBe(false)
      lab.move(big, low)
      expect(isMet(locale)).toBe(false)
      await lab.use()
      expect(isMet(locale)).toBe(true)
      expect(screen.getByText(spec.finding[locale])).toBeTruthy()
      lab.move(big, 100)
      expect(isMet(locale)).toBe(true)
    },
  )
})

it('moves every threshold while there is one for all', async () => {
  const lab = open(census, 'en')
  lab.move('cursive', 95)
  expect([lab.valueOf('typed'), lab.valueOf('block')]).toEqual(['95', '95'])
  await lab.separate()
  lab.move('typed', 70)
  expect([lab.valueOf('typed'), lab.valueOf('cursive')]).toEqual(['70', '95'])
})

it('says what each drawing shows, and keeps a used plan until it changes', async () => {
  const lab = open(census, 'en')
  const last = () => screen.getAllByRole('img').at(-1)
  expect(last()?.getAttribute('aria-label')).toContain('Checked: 3.')
  await lab.use()
  expect(last()?.getAttribute('aria-label')).toContain('Checked: 50.')
  const button = screen.getByRole('button', { name: SAY.use.en })
  expect(button.getAttribute('aria-disabled')).toBe('true')
  lab.move('cursive', 85)
  expect(button.getAttribute('aria-disabled')).not.toBe('true')
  expect(last()?.getAttribute('aria-label')).toContain('Checked: 3.')
})

it('starts over, with nothing to start over at the start', async () => {
  const lab = open(census, 'en')
  const button = screen.getByRole('button', { name: LAB_TEXT.restart.en })
  expect(button.getAttribute('aria-disabled')).toBe('true')
  await lab.lookAtEach()
  lab.move('typed', 100)
  await lab.user.click(button)
  expect(lab.valueOf('typed')).toBe('80')
  expect(reading('en')).toContain('only 3 are from cursive forms')
})
