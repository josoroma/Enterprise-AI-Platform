// @vitest-environment jsdom
import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { PromptTestsLab } from '@/components/labs/prompt-tests-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { PROMPT_TESTS_TEXT } from '@/lib/labs/prompt-tests/constants'
import type { PromptTestsSpec } from '@/lib/labs/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const chairs = labSample('prompt-tests', 'prompt-techniques')
const hotel = labSample('prompt-tests', 'prompt-versions')

const SAMPLES: [string, PromptTestsSpec][] = [
  ['prompt-techniques', chairs],
  ['prompt-versions', hotel],
]

const show = (spec: PromptTestsSpec, locale: Locale = 'en') => {
  render(<PromptTestsLab spec={spec} locale={locale} />)
  const button = (name: string | RegExp) => screen.getByRole('button', { name })
  return {
    user: userEvent.setup(),
    drawing: () => screen.getByRole('img').getAttribute('aria-label'),
    run: () => button(PROMPT_TESTS_TEXT.run[locale]),
    publish: () => button(/^(Publicar como|Publish as) v\d$/),
    restart: () => button(LAB_TEXT.restart[locale]),
    row: (text: string) =>
      screen.getByRole('button', { name: (name) => name.startsWith(text) }),
    option: (group: string, name: string) =>
      within(screen.getByRole('radiogroup', { name: group })).getByRole(
        'radio',
        { name },
      ),
    toggle: (name: string) => screen.getByRole('switch', { name }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
  }
}

const isOff = (button: HTMLElement) => button.getAttribute('aria-disabled')

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('PromptTestsLab', () => {
  describe.each(SAMPLES)('in %s', (_, spec) => {
    it.each(['es', 'en'] as const)(
      'is complete before scripts run: %s',
      (locale) => {
        const html = renderToString(
          <PromptTestsLab spec={spec} locale={locale} />,
        )
        const page = new DOMParser().parseFromString(html, 'text/html')
        const text = page.body.textContent
        for (const key of ['title', 'task', 'run', 'simulated'] as const)
          expect(text).toContain(PROMPT_TESTS_TEXT[key][locale])
        for (const item of spec.cases) expect(text).toContain(item.text[locale])
        expect(text).toContain(spec.base.text[locale])
        // Every mark is in its place, at both sizes. The server writes a mark
        // that has yet to come in as 0.001.
        const strips = page.querySelectorAll('li svg[viewBox^="0 0"] g[style]')
        expect(strips.length).toBeGreaterThan(spec.cases.length * 2)
        for (const strip of strips)
          expect(strip.getAttribute('style')).not.toMatch(
            /opacity: ?0(\.001)?(?![.\d])/,
          )
        expect(html).not.toMatch(/undefined|NaN/)
      },
    )

    it('opens with the challenge to do and nothing to run', () => {
      const { run, restart } = show(spec)
      screen.getByText(`${LAB_TEXT.goal.en}.`)
      expect(isOff(run())).toBe('true')
      expect(isOff(restart())).toBe('true')
    })
  })

  // The tests that walk the whole lab have more time, for a busy machine.
  it('goes from start to goal with one change at a time', async () => {
    const { user, run, option, drawing, reading } = show(chairs)
    await user.click(option('Examples', 'Three'))
    expect(drawing()).toContain('Run 2: 103 tokens, not run yet.')
    screen.getByText('103 tokens')

    await user.click(run())
    expect(drawing()).toContain('Run 2: 103 tokens, passes 4 of 5 cases')
    // The button keeps focus, so a keyboard does not lose its place.
    expect(document.activeElement).toBe(run())
    expect(isOff(run())).toBe('true')

    await user.click(option('Steps', 'Write them out'))
    await user.click(run())
    expect(reading()).toContain('none of the answers can be used')
    expect(drawing()).toContain('Run 3: 112 tokens, passes 0 of 5 cases')

    await user.click(option('Steps', 'With the label last'))
    await user.click(run())
    expect(drawing()).toContain('Run 4: 122 tokens, passes 5 of 5 cases.')
    screen.getByText('Challenge complete.')
    screen.getByText(chairs.finding.en)
    screen.getByText('With 80 messages a day: 9,760 tokens.')
  }, 12_000)

  it('opens a case with its answer, the expected one and the reason', async () => {
    const { user, row, option, run } = show(chairs)
    const indirect = row('Could you do it')
    expect(indirect.textContent).toContain('Fails.')
    expect(indirect.getAttribute('aria-expanded')).toBe('false')

    indirect.focus()
    await user.keyboard('{Enter}')
    expect(indirect.getAttribute('aria-expanded')).toBe('true')
    const panel = document.getElementById(
      indirect.getAttribute('aria-controls') ?? '',
    )
    expect(panel?.textContent).toContain('It answered: other')
    expect(panel?.textContent).toContain('Expected: quote')

    await user.click(option('Examples', 'Three'))
    expect(panel?.textContent).toContain('In the last run it answered: other')
    expect(indirect.textContent).toContain('Not run yet.')
    await user.click(run())
    expect(panel?.textContent).toContain('It answered: quote')
    expect(panel?.textContent).not.toContain('Expected')
    expect(indirect.textContent).toContain('Passes. Fixed.')

    await user.click(row('Are you open'))
    expect(indirect.getAttribute('aria-expanded')).toBe('false')
  })

  it('goes back to a version and leaves the draft where it was', async () => {
    const { user, publish, option, drawing, reading } = show(hotel, 'es')
    screen.getByText('Viernes: 20 palabras, sin probar')
    await user.click(option('La aplicación usa', 'v2'))
    expect(reading()).toContain('La aplicación volvió a la versión 2')
    expect(drawing()).toContain('La aplicación usa la versión 2.')
    expect(drawing()).toContain('Borrador: 75 tokens')

    await user.click(option('Largo de la respuesta', 'Breve, con condiciones'))
    expect(isOff(publish())).toBe('true')
    expect(reading()).toContain('La aplicación sigue con la versión 2.')
  })

  it('says what a run broke, in the language of the case', async () => {
    const { user, run, option, toggle, reading } = show(hotel, 'es')
    await user.click(option('Largo de la respuesta', 'Breve, con condiciones'))
    await user.click(run())
    await user.click(toggle('Idioma: Siempre en español'))
    await user.click(run())
    expect(reading()).toContain('rompió «Is there parking?»')
    expect(
      screen
        .getAllByText('Is there parking?')
        .every((said) => said.lang === 'en'),
    ).toBe(true)
  }, 12_000)

  it('publishes a better version, then puts the application on it', async () => {
    const { user, run, publish, option, drawing, reading } = show(hotel, 'es')
    await user.click(option('Largo de la respuesta', 'Breve, con condiciones'))
    await user.click(run())
    expect(drawing()).toContain('Borrador: 79 tokens, pasa 6 de 6 casos.')
    expect(publish().textContent).toBe('Publicar como v4')
    await user.click(publish())
    expect(drawing()).toContain('v4: 79 tokens, pasa 6 de 6 casos.')
    expect(reading()).toContain('La aplicación sigue con la versión 3.')
    expect(screen.queryByText('Reto logrado.')).toBeNull()

    await user.click(option('La aplicación usa', 'v4'))
    screen.getByText('Publicada por usted')
    screen.getByText('Reto logrado.')
    screen.getByText(hotel.finding.es)
  }, 12_000)

  it('goes by keyboard in the order it is read', async () => {
    const { user, row, publish, run, option, toggle } = show(hotel)
    row('Which rooms').focus()
    for (const next of [
      option('The application uses', 'v3'),
      publish(),
      run(),
      toggle('Rule for late arrivals'),
    ]) {
      await user.tab()
      expect(document.activeElement).toBe(next)
    }
  })

  it('counts the tokens of the instructions when the prompt is a template', () => {
    show(hotel)
    screen.getByText('Tokens in the instructions')
    cleanup()
    show(chairs)
    screen.getByText('Tokens in the prompt')
  })

  it('starts over', async () => {
    const { user, run, restart, toggle, drawing } = show(chairs)
    const opening = drawing()
    await user.click(toggle('Role'))
    await user.click(run())
    expect(drawing()).not.toBe(opening)
    await user.click(restart())
    expect(drawing()).toBe(opening)
    expect(toggle('Role').getAttribute('aria-checked')).toBe('false')
    expect(document.activeElement).toBe(restart())
  })

  it('shows a run at once when motion is reduced', async () => {
    stubLessMotion()
    const { user, run, option } = show(chairs)
    await user.click(option('Examples', 'One'))
    await user.click(run())
    const marks = document.querySelectorAll<SVGElement>('li svg g g g')
    await vi.waitFor(() => {
      for (const mark of marks) expect(mark.style.opacity || '1').toBe('1')
    })
    expect(marks.length).toBe(2 * 2 * chairs.cases.length)
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { reading } = show(hotel)
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        { ref: 'The application uses', action: 'setValue', args: ['v2'] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(reading()).toContain('back on version 2')
  })
})
