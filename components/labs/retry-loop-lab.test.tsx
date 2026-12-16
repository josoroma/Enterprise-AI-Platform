// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { beforeAll, expect, it } from 'vitest'

import { RetryLoopLab } from '@/components/labs/retry-loop-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { CHOICE_TEXT, RETRY_LOOP_TEXT } from '@/lib/labs/retry-loop/constants'
import type { RetryLoopSpec } from '@/lib/labs/retry-loop/schema'
import type { Choice } from '@/lib/labs/retry-loop/types'
import { rightChoice } from '@/lib/labs/retry-loop/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const spec = labSample('retry-loop', 'validation-and-retries')
const SAY = RETRY_LOOP_TEXT

const open = (spec: RetryLoopSpec, locale: Locale) => {
  render(<RetryLoopLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const choices = screen.getByRole('group', { name: SAY.question[locale] })
  const button = (choice: Choice) =>
    within(choices).getByRole('button', {
      name: (name) => name.startsWith(CHOICE_TEXT[choice][locale]),
    })
  return {
    user,
    button,
    send: (choice: Choice) => user.click(button(choice)),
    next: () =>
      user.click(screen.getByRole('button', { name: SAY.another[locale] })),
  }
}

/** The small drawing and the wide one say the same. */
const picture = () => {
  const [small, wide] = screen
    .getAllByRole('img')
    .map((image) => image.getAttribute('aria-label'))
  expect(small).toBe(wide)
  return small ?? ''
}

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

it.each(LOCALES)('is drawn before scripts run in %s', (locale) => {
  const html = renderToString(<RetryLoopLab spec={spec} locale={locale} />)
  expect(html).toContain('departure_date')
  expect(html).toContain(SAY.ask[locale])
})

it.each(LOCALES)('goes from start to goal in %s', async (locale) => {
  const { send, next } = open(spec, locale)
  for (const [index, item] of spec.cases.entries()) {
    const before = picture()
    await send(rightChoice(item))
    expect(picture()).not.toBe(before)
    expect(reading(locale)).toContain(item[rightChoice(item)].why[locale])
    if (index < spec.cases.length - 1) await next()
  }
  expect(screen.queryByRole('button', { name: SAY.another[locale] })).toBeNull()
  expect(screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeTruthy()
})

it('shows what a wrong choice brings, and lets the reader try again', async () => {
  const { send, button } = open(spec, 'en')
  await send('again')
  expect(picture()).toContain('departure_date: 14/01/2027 (wrong)')
  expect(reading('en')).toContain('That did not help. Claude knows something')
  expect(button('again').textContent).toContain('(it did not work)')
  await send('again')
  expect(picture()).toContain('Attempt 3')
  await send('exact')
  expect(picture()).toContain('departure_date: 2027-01-14 (right)')
  expect(picture()).toContain('Retries so far: 3, 5,920 tokens')
  expect(button('same').getAttribute('aria-disabled')).toBe('true')
})

it('keeps each case as the reader left it', async () => {
  const { user, send } = open(spec, 'en')
  await send('same')
  await user.click(screen.getByRole('button', { name: LAB_TEXT.nextCase.en }))
  expect(picture()).toContain('Attempt 1')
  await user.click(
    screen.getByRole('button', { name: LAB_TEXT.previousCase.en }),
  )
  expect(picture()).toContain('Attempt 2')
})

it('works with the keyboard alone, and the focus never gets lost', async () => {
  const { user } = open(spec, 'en')
  const tabTo = async (name: string) => {
    for (let step = 0; step < 20; step += 1) {
      await user.tab()
      if (document.activeElement?.textContent === name) return
    }
    throw new Error(`Nothing called ${name} takes focus`)
  }
  await tabTo(CHOICE_TEXT.exact.en)
  await user.keyboard('{Enter}')
  expect(document.activeElement?.textContent).toContain(CHOICE_TEXT.exact.en)
  await tabTo(SAY.another.en)
  await user.keyboard('{Enter}')
  // The first answer comes right after the question.
  expect(document.activeElement?.textContent).toBe(SAY.question.en)
  await user.tab()
  expect(document.activeElement?.textContent).toBe(CHOICE_TEXT.same.en)
})

it('starts over', async () => {
  const { user, send } = open(spec, 'es')
  const restart = screen.getByRole('button', { name: LAB_TEXT.restart.es })
  expect(restart.getAttribute('aria-disabled')).toBe('true')
  await send('exact')
  await user.click(restart)
  expect(picture()).toContain('Reintentos en total: 0, 0 tokens')
  expect(document.activeElement?.textContent).toBe(SAY.question.es)
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open(spec, 'en')
  for (const { component, ref, label } of agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more'))
    expect(label, `${component} ${ref} has no name`).toBeTruthy()
})
