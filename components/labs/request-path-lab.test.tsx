// @vitest-environment jsdom
import {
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

import { RequestPathLab } from '@/components/labs/request-path-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { REQUEST_PATH_TEXT } from '@/lib/labs/request-path/constants'
import type { RequestPathSpec } from '@/lib/labs/schema'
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

const nursery = labSample('request-path', 'what-bedrock-does')
const app = labSample('request-path', 'from-playground-to-app')
const clinic = labSample('request-path', 'securing-ai-systems')

const open = (spec: RequestPathSpec, locale: Locale) => {
  render(<RequestPathLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const station = (id: string) => spec.stations.find((item) => item.id === id)
  const request = (id: string) => {
    const index = spec.requests.findIndex((item) => item.id === id)
    return `${index + 1}. ${spec.requests[index]?.text[locale]}`
  }
  return {
    user,
    press: (name: 'send' | 'sendAll' | 'toStart' | 'allLayers') =>
      user.click(
        screen.getByRole('button', { name: REQUEST_PATH_TEXT[name][locale] }),
      ),
    set: (id: string, option: string) =>
      user.click(
        within(
          screen.getByRole('radiogroup', { name: station(id)?.name[locale] }),
        ).getByRole('radio', {
          name: station(id)?.options?.find((item) => item.id === option)?.label[
            locale
          ],
        }),
      ),
    pick: (id: string) =>
      user.click(
        within(
          screen.getByRole('radiogroup', {
            name: REQUEST_PATH_TEXT.requests[locale],
          }),
        ).getByRole('radio', { name: (name) => name.startsWith(request(id)) }),
      ),
    done: () =>
      within(
        screen.getByRole('radiogroup', {
          name: REQUEST_PATH_TEXT.requests[locale],
        }),
      ).queryAllByRole('radio', {
        name: (name) => name.endsWith(`(${LAB_TEXT.done[locale]})`),
      }).length,
  }
}

/** The two layouts of the drawing, of which a page shows one. */
const pictures = () =>
  screen.getAllByRole('img').map((image) => image.getAttribute('aria-label'))

const reading = (locale: Locale) =>
  screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling?.textContent

const isMet = (locale: Locale) =>
  screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null

/** How the request in front of the reader ended. */
const ending = () =>
  [...document.querySelectorAll('[aria-live] strong')].find((verdict) =>
    / ending\.| final\.|^Final /.test(verdict.textContent),
  )?.parentElement?.textContent

describe.each(LOCALES)('RequestPathLab in %s', (locale) => {
  it.each([nursery, app, clinic])(
    'has every station and request before any script runs',
    (spec) => {
      const html = renderToString(
        <RequestPathLab spec={spec} locale={locale} />,
      )
      const page = new DOMParser().parseFromString(html, 'text/html').body
      for (const { name } of spec.stations)
        expect(page.textContent).toContain(name[locale])
      for (const { text } of spec.requests)
        expect(page.textContent).toContain(text[locale])
      // On the server, Motion writes an opacity of 0 as 0.001.
      expect(html).not.toContain('opacity:0.001')
    },
  )

  it('takes the nursery from the first model to the best one for each job', async () => {
    const { press, set, pick, done } = open(nursery, locale)
    expect(reading(locale)).toContain(nursery.stations[0]?.name[locale])
    await press('sendAll')
    expect(ending()).toContain(REQUEST_PATH_TEXT.good[locale])
    expect(done()).toBe(0)
    await set('model', 'brisa')
    expect(ending()).toBeUndefined()
    await press('sendAll')
    expect(done()).toBe(1)
    expect(isMet(locale)).toBe(false)
    expect(pictures()[0]).toContain(REQUEST_PATH_TEXT.bad[locale])
    // The app, the permission and the service, once in each layout.
    expect(screen.getAllByText(REQUEST_PATH_TEXT.same[locale])).toHaveLength(6)
    await set('model', 'trazo')
    await pick('drawing')
    await press('send')
    expect(isMet(locale)).toBe(true)
    expect(screen.getByText(new RegExp(nursery.finding[locale]))).toBeTruthy()
  })

  it('takes the app to the one setting that works for everyone', async () => {
    const { press, set, done } = open(app, locale)
    await press('sendAll')
    expect(ending()).toContain('403')
    await set('permission', 'valid')
    await set('question-check', 'on')
    await press('sendAll')
    expect(isMet(locale)).toBe(false)
    expect(done()).toBe(2)
    await set('documents', 'manuals')
    // The old endings are no longer true.
    expect(done()).toBe(0)
    await press('sendAll')
    expect(isMet(locale)).toBe(true)
    expect(done()).toBe(4)
  })

  it('hides a phone number on the way out of the app', async () => {
    const { press, set, pick } = open(app, locale)
    await set('permission', 'valid')
    await set('documents', 'all')
    await pick('neighbor')
    await press('send')
    expect(ending()).toContain('77 000 00 00')
    await set('answer-check', 'on')
    await press('send')
    expect(ending()).toContain('{PHONE}')
    // The drawing tells it from a check that only lets the request through.
    expect(pictures()[0]).toContain(
      app.stations.find(({ id }) => id === 'answer-check')?.name[locale] +
        (locale === 'es' ? '».' : '”.'),
    )
  })

  it('says what the log kept, and writes it in the notebook', async () => {
    const { user, press, set } = open(app, locale)
    await set('permission', 'valid')
    await press('sendAll')
    expect(reading(locale)).toContain(app.record?.off[locale])
    await user.click(
      screen.getByRole('switch', { name: app.record?.name[locale] }),
    )
    expect(reading(locale)).toBe(app.record?.on[locale])
  })

  it('stops each bad request of the clinic with one layer', async () => {
    const { press, set, done } = open(clinic, locale)
    await press('sendAll')
    expect(done()).toBe(2)
    expect(
      screen.queryByRole('button', {
        name: REQUEST_PATH_TEXT.allLayers[locale],
      }),
    ).toBeNull()
    for (const [station, option] of [
      ['iam', 'least'],
      ['guardrail', 'on'],
      ['policy', 'agentcore'],
    ] as const) {
      expect(isMet(locale)).toBe(false)
      await set(station, option)
      await press('sendAll')
      await press('toStart')
    }
    expect(isMet(locale)).toBe(true)
    await press('allLayers')
    const [picture] = pictures()
    for (const id of ['iam', 'guardrail', 'policy'])
      expect(picture).toContain(
        clinic.stations.find((station) => station.id === id)?.name[locale],
      )
    expect(picture).not.toContain(REQUEST_PATH_TEXT.bad[locale])
    expect(isMet(locale)).toBe(true)
  })

  it('does not count a layer among several changes', async () => {
    const { press, set, pick, done } = open(clinic, locale)
    await set('iam', 'least')
    await set('guardrail', 'on')
    await pick('attack')
    await press('send')
    expect(ending()).toContain(REQUEST_PATH_TEXT.good[locale])
    expect(done()).toBe(0)
    expect(reading(locale)).toContain('2')
  })
})

it('draws the same path in both layouts', async () => {
  const { press } = open(clinic, 'en')
  await press('sendAll')
  const [wide, phone] = pictures()
  expect(wide).toBeTruthy()
  expect(phone).toBe(wide)
})

it('works with the keyboard alone', async () => {
  const { user } = open(app, 'en')
  const tabTo = async (name: string) => {
    for (let step = 0; step < 30; step += 1) {
      await user.tab()
      const { activeElement } = document
      const label =
        activeElement?.getAttribute('aria-label') ??
        activeElement?.textContent ??
        ''
      const group = activeElement
        ?.closest('[role=radiogroup]')
        ?.getAttribute('aria-label')
      if (label === name || group === name) return
    }
    throw new Error(`Nothing called ${name} takes focus`)
  }
  await tabTo('Permission')
  await user.keyboard('{ArrowRight}')
  await tabTo('Check on the way in')
  await user.keyboard('{ArrowRight}')
  await tabTo('Knowledge base')
  await user.keyboard('{ArrowRight}')
  screen.getByRole('button', { name: 'Send all' }).focus()
  await user.keyboard('{Enter}')
  expect(isMet('en')).toBe(true)
})

it('shows the answer once the request gets there', async () => {
  motion.still = false
  const { press } = open(nursery, 'en')
  await press('sendAll')
  expect(ending()).toBeUndefined()
  expect(reading('en')).toBe('The 2 requests are on their way.')
  await waitFor(() => expect(ending()).toContain('lemon tree'), {
    timeout: 3000,
  })
  await waitFor(() => expect(reading('en')).toContain('0 of 2.'))
})

it('keeps what was reached while the requests run again', async () => {
  const { press, set } = open(nursery, 'en')
  await set('model', 'brisa')
  await press('send')
  await set('model', 'trazo')
  await press('sendAll')
  expect(isMet('en')).toBe(true)
  motion.still = false
  await set('model', 'cumbre')
  await press('sendAll')
  expect(isMet('en')).toBe(true)
})

it('does not give the result away when all are sent twice', async () => {
  const { set, done } = open(app, 'en')
  await set('permission', 'valid')
  await set('question-check', 'on')
  motion.still = false
  await set('documents', 'manuals')
  const sendAll = screen.getByRole('button', { name: 'Send all' })
  // Both at once: a slow machine would finish the first run in between.
  fireEvent.click(sendAll)
  fireEvent.click(sendAll)
  expect(isMet('en')).toBe(false)
  expect(done()).toBe(0)
  await waitFor(() => expect(isMet('en')).toBe(true), { timeout: 3000 })
  expect(done()).toBe(4)
})

it('lets an agent find and use every control', async () => {
  const agent = createAgent()
  open(app, 'en')
  for (const { component, ref, label } of agent
    .snapshot()
    .filter((entry) => !entry.offPage && entry.component !== 'more'))
    expect(label, `${component} ${ref} has no name`).toBeTruthy()
  const result = await agent.act({
    steps: [
      { ref: 'Permission', action: 'setValue', args: ['Valid'] },
      { ref: 'Check on the way in', action: 'setValue', args: ['On'] },
      { ref: 'Knowledge base', action: 'setValue', args: ['Manuals'] },
      { ref: 'Send all', action: 'press' },
    ],
  })
  expect(result.ok, result.error?.message).toBe(true)
  await waitFor(() => expect(isMet('en')).toBe(true))
})
