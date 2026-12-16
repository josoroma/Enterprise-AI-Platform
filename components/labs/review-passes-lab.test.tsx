// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { ReviewPassesLab } from '@/components/labs/review-passes-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  REVIEW_PASSES_TEXT,
  REVIEWER_TEXT,
  WAY_TEXT,
} from '@/lib/labs/review-passes/constants'
import type { ReviewPassesSpec } from '@/lib/labs/review-passes/schema'
import type { Reviewer, Way } from '@/lib/labs/review-passes/types'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const payroll = labSample('review-passes', 'breaking-down-work')
const tax = labSample('review-passes', 'independent-review')
const SAY = REVIEW_PASSES_TEXT

const open = (spec: ReviewPassesSpec, locale: Locale) => {
  render(<ReviewPassesLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const pick = (name: string) => user.click(screen.getByRole('radio', { name }))
  return {
    user,
    split: (way: Way) => pick(WAY_TEXT[way][locale]),
    ask: (reviewer: Reviewer) => pick(REVIEWER_TEXT[reviewer][locale]),
  }
}

const picture = () => screen.getByRole('img').getAttribute('aria-label')

const results = () =>
  within(screen.getByRole('list'))
    .getAllByRole('listitem')
    .map((item) => item.textContent ?? '')

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

const counts = (locale: Locale, found: number) =>
  screen.queryByText(fillText(SAY.headline[locale], { found, total: 4 })) !==
  null

describe.each(LOCALES)('ReviewPassesLab in %s', (locale) => {
  it.each([payroll, tax])('shows a review before any script runs', (spec) => {
    const html = renderToString(<ReviewPassesLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html').body
    for (const file of spec.files) expect(page.textContent).toContain(file)
    for (const { text } of spec.problems)
      expect(page.textContent).toContain(text[locale])
  })

  it('reaches the goal only with a pass across files', async () => {
    const { split } = open(payroll, locale)
    expect(counts(locale, 1)).toBe(true)
    const first = picture()
    await split('bigger')
    expect(counts(locale, 1)).toBe(true)
    expect(picture()).toBe(first)
    await split('files')
    expect(counts(locale, 3)).toBe(true)
    expect(picture()).not.toBe(first)
    expect(isMet(locale)).toBe(false)
    await split('both')
    expect(counts(locale, 4)).toBe(true)
    expect(isMet(locale)).toBe(true)
    screen.getByText(payroll.finding[locale], { exact: false })
  })

  it('keeps the goal until the reader starts over', async () => {
    const { user, split } = open(payroll, locale)
    const restart = screen.getByRole('button', {
      name: LAB_TEXT.restart[locale],
    })
    expect(restart.getAttribute('aria-disabled')).toBe('true')
    await split('both')
    await split('all')
    expect(isMet(locale)).toBe(true)
    await user.click(restart)
    expect(isMet(locale)).toBe(false)
    expect(counts(locale, 1)).toBe(true)
  })

  it('needs a new session to question an idea of the old one', async () => {
    const { split, ask } = open(tax, locale)
    const idea = tax.assumption?.[locale] ?? ''
    screen.getByText(idea, { exact: false })
    await split('both')
    const before = results()[1]
    expect(isMet(locale)).toBe(false)
    await ask('thinking')
    expect(results()[1]).toBe(before)
    expect(isMet(locale)).toBe(false)
    await ask('new')
    expect(results()[1]).not.toBe(before)
    expect(screen.queryByText(idea, { exact: false })).toBeNull()
    expect(isMet(locale)).toBe(true)
  })

  it('works with the keyboard', async () => {
    const { user } = open(payroll, locale)
    await user.tab()
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}')
    expect(isMet(locale)).toBe(true)
  })

  it('asks who reviews only when the lesson has it', () => {
    open(payroll, locale)
    expect(
      screen.queryByRole('radiogroup', { name: SAY.reviewers[locale] }),
    ).toBeNull()
  })
})
