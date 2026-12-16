// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it } from 'vitest'

import { GroupBalanceLab } from '@/components/labs/group-balance-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { GROUP_BALANCE_TEXT as TEXT } from '@/lib/labs/group-balance/constants'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

beforeAll(stubBrowser)

const spec = labSample('group-balance', 'data-bias-and-variance')

const show = (locale: Locale = 'en') => {
  render(<GroupBalanceLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const slider = () =>
    screen.getByRole('slider', {
      name: fillText(TEXT.share[locale], { few: spec.groups[1][locale] }),
    })
  const picture = (at: number) =>
    screen.getAllByRole('img')[at]?.getAttribute('aria-label') ?? ''
  return {
    user,
    slider,
    toShare: (share: number) =>
      fireEvent.change(slider(), { target: { value: String(share) } }),
    toggle: (name: 'open' | 'close') =>
      user.click(screen.getByRole('button', { name: TEXT[name][locale] })),
    extra: () => screen.getByRole('switch'),
    training: () => picture(0),
    crowd: () => picture(1),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
    isMet: () =>
      screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`) !== null,
  }
}

describe.each(LOCALES)('GroupBalanceLab in %s', (locale) => {
  it('is complete before scripts run', () => {
    const html = renderToString(<GroupBalanceLab spec={spec} locale={locale} />)
    const page = new DOMParser().parseFromString(html, 'text/html')
    for (const text of [
      TEXT.task[locale],
      spec.features[0][locale],
      spec.features[1][locale],
      spec.extra[locale],
      spec.classes[0][locale],
      spec.classes[1][locale],
      '89%',
      TEXT.simulated[locale],
    ])
      expect(page.body.textContent).toContain(text)
    expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
  })

  it('goes from the start to the goal', async () => {
    const lab = show(locale)
    expect(lab.reading()).toBe(fillText(TEXT.readStart[locale], { all: '89%' }))
    expect(lab.isMet()).toBe(false)
    expect(screen.queryByText(spec.finding[locale])).toBeNull()

    await lab.toggle('open')
    expect(lab.crowd()).toContain('53')
    lab.toShare(40)
    expect(lab.training()).toMatch(/120.*80/)
    expect(lab.reading()).toMatch(/84%.*85%/)
    expect(lab.isMet()).toBe(false)

    await lab.user.click(lab.extra())
    expect(lab.isMet()).toBe(true)
    expect(
      screen.getByText(spec.finding[locale], { exact: false }),
    ).toBeTruthy()
    lab.toShare(10)
    expect(lab.reading()).toMatch(/53%.*86%/)
    expect(lab.isMet()).toBe(true)
  })
})

describe('the controls', () => {
  it('offer the extra fact once the groups are open', async () => {
    const lab = show()
    // Both forms stay in the page, so recording the fact moves nothing.
    const said = () =>
      Array.from(
        screen
          .getAllByRole('listitem')
          .at(-1)
          ?.querySelectorAll('[aria-hidden=false]') ?? [],
        ({ textContent }) => textContent,
      )
    expect(lab.extra().hasAttribute('data-disabled')).toBe(true)
    await lab.user.click(lab.extra())
    expect(said()).toEqual([`${spec.extra.en} (${TEXT.notRecorded.en})`])
    await lab.toggle('open')
    await lab.user.click(lab.extra())
    expect(said()).toEqual([spec.extra.en])
  })

  it('go back to everyone together, with focus where it was', async () => {
    const lab = show()
    const button = screen.getByRole('button', { name: TEXT.open.en })
    await lab.toggle('open')
    expect(document.activeElement).toBe(button)
    expect(lab.crowd()).toContain('City')
    await lab.toggle('close')
    expect(document.activeElement).toBe(button)
    expect(lab.crowd()).toBe(
      'Everyone together: the model gets 89 of every 100 students right.',
    )
  })

  it('work from the keyboard alone', async () => {
    const lab = show()
    await lab.user.tab()
    await lab.user.keyboard('{Enter}')
    await lab.user.tab()
    expect(document.activeElement).toBe(lab.slider())
    expect(lab.slider().getAttribute('aria-valuetext')).toBe('10%')
    await lab.user.tab()
    await lab.user.keyboard(' ')
    expect(lab.reading()).toContain('from 53% to 86%')
  })
})

describe('an agent', () => {
  it('finds every control by name and reaches the goal', async () => {
    const agent = createAgent()
    const lab = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    await lab.toggle('open')
    const { ok, error } = await agent.act({
      steps: [
        { ref: 'Training examples: Rural', action: 'setValue', args: [25] },
        { ref: 'Also record: Lessons downloaded', action: 'toggle' },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(lab.isMet()).toBe(true)
  })
})
