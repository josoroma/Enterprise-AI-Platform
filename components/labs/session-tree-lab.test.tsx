// @vitest-environment jsdom
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { SessionTreeLab } from '@/components/labs/session-tree-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import {
  COST_TEXT,
  SESSION_TREE_TEXT,
  WAY_TEXT,
} from '@/lib/labs/session-tree/constants'
import type { Way } from '@/lib/labs/session-tree/types'
import { costOf, endOf, everyAnswer } from '@/lib/labs/session-tree/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const spec = labSample('session-tree', 'resuming-and-forking')
const SAY = SESSION_TREE_TEXT

const open = (locale: Locale) => {
  render(<SessionTreeLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  return {
    user,
    choose: (way: Way) =>
      user.click(
        screen.getByRole('button', {
          name: (name) => name.startsWith(WAY_TEXT[way][locale]),
        }),
      ),
    tell: () =>
      user.click(screen.getByRole('switch', { name: SAY.tell[locale] })),
    another: () => screen.queryByRole('button', { name: SAY.another[locale] }),
    goTo: (id: string) =>
      user.click(
        screen.getByRole('radio', {
          name: spec.cases.find((item) => item.id === id)?.happened[locale],
        }),
      ),
  }
}

/** The two sizes of the drawing, of which a page shows one. */
const pictures = () =>
  screen.getAllByRole('img').map((image) => image.getAttribute('aria-label'))

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

describe.each(LOCALES)('SessionTreeLab in %s', (locale) => {
  it('has the situation, the question and the tree before scripts run', () => {
    const html = renderToString(<SessionTreeLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html').body
    expect(page.textContent).toContain(spec.cases[0]?.happened[locale])
    expect(page.textContent).toContain(SAY.ask[locale])
    expect(page.textContent).toContain(SAY.disk[locale])
  })

  it('goes from start to goal, and starts over', async () => {
    const { user, choose, tell, another } = open(locale)
    for (const [index, item] of spec.cases.entries()) {
      expect(isMet(locale)).toBe(false)
      expect(another()).toBeNull()
      const right = everyAnswer(item).find(
        (answer) => costOf(spec, item, answer) === null,
      )
      if (!right) throw new Error(`${item.id} cannot be solved`)
      await choose(right.way)
      if (right.isTold) await tell()
      expect(reading(locale)).toContain(COST_TEXT.right[locale])
      expect(reading(locale)).toContain(endOf(item, right).why[locale])
      const button = another()
      expect(button === null).toBe(index === spec.cases.length - 1)
      if (button) await user.click(button)
    }
    expect(isMet(locale)).toBe(true)

    await user.click(
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
    )
    expect(isMet(locale)).toBe(false)
    expect(document.activeElement?.textContent).toBe(SAY.ask[locale])
  })
})

it('shows what a wrong way costs, and lets the reader change it', async () => {
  const { choose, another } = open('en')
  await choose('fresh')
  expect(screen.getByText('It pays for the analysis twice.')).toBeTruthy()
  expect(another()).toBeNull()
  const fresh = screen.getByRole('button', {
    name: /^New with a summary ?\(wrong\)$/,
  })
  expect(fresh.getAttribute('aria-pressed')).toBe('true')
  await choose('resume')
  expect(screen.queryByText('It pays for the analysis twice.')).toBeNull()
  expect(fresh.getAttribute('aria-pressed')).toBe('false')
  expect(another()).not.toBeNull()
})

it('asks what to tell only when a session is resumed over changes', async () => {
  const { goTo, choose, tell } = open('en')
  await choose('resume')
  expect(screen.queryByRole('switch')).toBeNull()
  await goTo('teammate')
  expect(screen.queryByRole('switch')).toBeNull()
  await choose('resume')
  expect(pictures()[0]).toContain('slow-report today: 2 out of date')
  await tell()
  expect(pictures()[0]).toContain('slow-report today: re-reads 2')
  expect(
    screen.getByText('stock.sql and export.py changed. Read them again.'),
  ).toBeTruthy()
  // Pressing the same way again keeps what the session was told.
  await choose('resume')
  expect(pictures()[0]).toContain('re-reads 2')
  await choose('fork')
  expect(screen.queryByRole('switch')).toBeNull()
})

it('says the same at both sizes, and that the forks are apart', async () => {
  const { goTo, choose } = open('en')
  await goTo('two-fixes')
  await choose('fork')
  const [narrow, wide] = pictures()
  expect(narrow).toBe(wide)
  expect(narrow).toContain('slow-report today: can’t see B. Fork: can’t see A.')
})

it('keeps each answer when the reader comes back to a situation', async () => {
  const { goTo, choose } = open('en')
  await choose('fork')
  await goTo('rewrite')
  expect(pictures()[0]).toContain('still to be chosen')
  await goTo('next-day')
  expect(screen.getByText('That is one session too many.')).toBeTruthy()
})
