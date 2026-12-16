// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { SchemaFormLab } from '@/components/labs/schema-form-lab'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { SCHEMA_FORM_TEXT } from '@/lib/labs/schema-form/constants'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const spec = labSample('schema-form', 'json-schemas')

/** The drawing is there at both sizes, and CSS shows one. */
const first = (elements: HTMLElement[]): HTMLElement => {
  const [element] = elements
  if (!element) throw new Error('Nothing found')
  return element
}

const show = (locale: Locale = 'en') => {
  render(<SchemaFormLab spec={spec} locale={locale} />)
  const text = (key: 'required' | 'nullable') => SCHEMA_FORM_TEXT[key][locale]
  return {
    user: userEvent.setup(),
    option: (field: 'order' | 'total', value: 'required' | 'nullable') =>
      within(
        screen.getByRole('radiogroup', {
          name: spec.fields[field].label[locale],
        }),
      ).getByRole('radio', { name: text(value) }),
    toggle: (name: 'other' | 'unclear') =>
      screen.getByRole('button', {
        name: SCHEMA_FORM_TEXT.withOption[locale].replace('{option}', name),
      }),
    total: (supplier: string) =>
      first(
        screen.getAllByRole('button', { name: new RegExp(`^${supplier}:`) }),
      ),
    restart: () =>
      screen.getByRole('button', { name: LAB_TEXT.restart[locale] }),
    drawing: () => first(screen.getAllByRole('img')).getAttribute('aria-label'),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
  }
}

type Lab = ReturnType<typeof show>

const setRight = async ({ user, option, toggle }: Lab) => {
  await user.click(option('order', 'nullable'))
  await user.click(toggle('other'))
  await user.click(toggle('unclear'))
}

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('SchemaFormLab', () => {
  it.each(['es', 'en'] as const)(
    'is complete before scripts run: %s',
    (locale) => {
      const html = renderToString(<SchemaFormLab spec={spec} locale={locale} />)
      const page = new DOMParser().parseFromString(html, 'text/html')
      const text = page.body.textContent
      for (const key of ['title', 'task', 'simulated', 'goalShape'] as const)
        expect(text).toContain(SCHEMA_FORM_TEXT[key][locale])
      for (const { supplier, quantity } of spec.invoices) {
        expect(text).toContain(supplier)
        expect(text).toContain(quantity[locale])
      }
      expect(html).not.toMatch(/undefined|NaN/)
      for (const part of page.querySelectorAll('svg [style]'))
        expect(part.getAttribute('style')).not.toMatch(
          /opacity: ?0(\.001)?(?![.\d])/,
        )
    },
  )

  it('opens with three records that say more than their invoice', () => {
    const { drawing, reading, restart } = show()
    expect(reading()).toBe(
      '3 of the 4 records hold something their invoice doesn’t say. All 4 fit the schema.',
    )
    expect(drawing()).toContain(
      'Tubalia: purchase_order PO-4480, which the invoice doesn’t have;',
    )
    expect(drawing()).toContain('unit piece for “6 rolls”')
    expect(restart().getAttribute('aria-disabled')).toBe('true')
    expect(screen.queryByRole('button', { name: /^Cal Duna:/ })).toBeNull()
  })

  it('answers each choice beside it, and announces it once', async () => {
    const { user, option, toggle, reading } = show()
    const isSaidTwice = (start: string) => {
      expect(reading()?.startsWith(start)).toBe(true)
      // Under its control on a phone, and in its own place in a wide lab.
      expect(screen.getAllByText(new RegExp(`^${start}`))).toHaveLength(3)
    }
    await user.click(option('order', 'nullable'))
    isSaidTwice('Tubalia has no order number')
    await user.click(option('order', 'required'))
    isSaidTwice('The field requires a string')
    expect(reading()).toContain('Claude filled the gap with PO-4480')
    await user.click(option('total', 'nullable'))
    isSaidTwice('All 4 invoices have a total, so no record changed')
    await user.click(toggle('unclear'))
    isSaidTwice('“30 pc/m” can be read as piece or as meter. With unclear')
    expect(reading()).toContain('its word (roll) is lost')
  })

  it('goes from start to goal in two steps', async () => {
    const lab = show('es')
    const { user, total, drawing, reading } = lab
    await setRight(lab)
    expect(drawing()).toContain('purchase_order null;')
    expect(drawing()).toContain('unit other por «6 rollos»; unit_detail rollo;')
    expect(drawing()).not.toContain('no es fiel')
    screen.getByText(SCHEMA_FORM_TEXT.goalPick.es)

    await user.click(total('Voltera'))
    expect(reading()).toContain('No es Voltera: 480 + 60 son 540')
    expect(total('Voltera').getAttribute('aria-pressed')).toBe('true')
    expect(screen.queryByText('Reto logrado.')).toBeNull()

    await user.click(total('Cal Duna'))
    expect(reading()).toContain('Es Cal Duna: 320 + 80 son 400')
    expect(drawing()).toContain('total 480, y sus importes suman 400')
    screen.getByText('Reto logrado.')
    screen.getByText(SCHEMA_FORM_TEXT.goalFound.es)
  })

  it('asks for a total that cannot be null', async () => {
    const lab = show()
    await lab.user.click(lab.option('total', 'nullable'))
    await setRight(lab)
    expect(lab.reading()).toContain('that field doesn’t need null')
    expect(screen.queryByRole('button', { name: /^Cal Duna:/ })).toBeNull()
    await lab.user.click(lab.option('total', 'required'))
    screen.getByText(SCHEMA_FORM_TEXT.goalPick.en)
  })

  it('works with the keyboard alone', async () => {
    const { user, option, toggle, total, restart } = show()
    await user.tab()
    expect(document.activeElement).toBe(option('order', 'required'))
    await user.keyboard('{ArrowRight}')
    expect(option('order', 'nullable').getAttribute('aria-checked')).toBe(
      'true',
    )
    await user.tab()
    expect(document.activeElement).toBe(toggle('other'))
    await user.keyboard(' ')
    await user.tab()
    await user.keyboard('{Enter}')
    expect(toggle('unclear').getAttribute('aria-pressed')).toBe('true')
    await user.tab()
    expect(document.activeElement).toBe(option('total', 'required'))
    total('Cal Duna').focus()
    await user.keyboard('{Enter}')
    screen.getByText('Challenge complete.')
    restart().focus()
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(restart())
  })

  it('starts over', async () => {
    const lab = show()
    const opening = lab.drawing()
    await setRight(lab)
    await lab.user.click(lab.total('Cal Duna'))
    await lab.user.click(lab.restart())
    expect(lab.drawing()).toBe(opening)
    expect(lab.option('order', 'required').getAttribute('aria-checked')).toBe(
      'true',
    )
    expect(screen.queryByRole('button', { name: /^Cal Duna:/ })).toBeNull()
    screen.getByText('Challenge.')
  })

  it('shows a change at once when motion is reduced', async () => {
    stubLessMotion()
    const lab = show()
    await setRight(lab)
    await vi.waitFor(() => {
      for (const part of document.querySelectorAll<SVGElement>('svg [style]'))
        expect(part.style.opacity || '1').toBe('1')
    })
  })

  it('gives every control a name an agent can use', async () => {
    const agent = createAgent()
    const { reading } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: [
        { ref: 'purchase_order', action: 'setValue', args: ['nullable'] },
      ],
    })
    expect(ok, error?.message).toBe(true)
    expect(reading()).toContain('Tubalia has no order number')
  })
})
