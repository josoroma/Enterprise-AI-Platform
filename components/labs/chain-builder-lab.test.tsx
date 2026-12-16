// @vitest-environment jsdom
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { renderToString } from 'react-dom/server'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ChainBuilderLab } from '@/components/labs/chain-builder-lab'
import type { Locale } from '@/lib/i18n/types'
import {
  CHAIN_BUILDER_TEXT,
  KIND_TEXT,
} from '@/lib/labs/chain-builder/constants'
import { findChains } from '@/lib/labs/chain-builder/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import type { ChainBuilderSpec } from '@/lib/labs/schema'
import { stubBrowser, stubLessMotion } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

const services = labSample('chain-builder', 'aws-ai-services')
const models = labSample('chain-builder', 'foundation-models')

/** What a form says, as the lesson words it today. */
const sampleOf = (id: string) => {
  const sample = services.forms.find((form) => form.id === id)?.sample.en
  if (!sample) throw new Error(`There is no form called ${id}`)
  return sample
}

const SAMPLES: [string, ChainBuilderSpec][] = [
  ['aws-ai-services', services],
  ['foundation-models', models],
]

const show = (spec: ChainBuilderSpec = services, locale: Locale = 'en') => {
  const { container } = render(<ChainBuilderLab spec={spec} locale={locale} />)
  const text = (key: 'orders' | 'remove' | 'clear') =>
    CHAIN_BUILDER_TEXT[key][locale]
  // The list of the wide layout. jsdom shows the phone's layout as well.
  const jobs = within(screen.getByRole('radiogroup', { name: text('orders') }))
  return {
    container,
    user: userEvent.setup(),
    drawing: () => screen.getByRole('img').getAttribute('aria-label'),
    /** Its name gets "(solved)" at the end once it is. */
    job: (text: string) =>
      jobs.getByRole('radio', { name: (name) => name.startsWith(text) }),
    add: (name: string) => screen.getByRole('button', { name }),
    remove: screen.getByRole('button', { name: text('remove') }),
    clear: screen.getByRole('button', { name: text('clear') }),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent,
  }
}

beforeAll(stubBrowser)
afterEach(() => vi.unstubAllGlobals())

describe('ChainBuilderLab', () => {
  describe.each(SAMPLES)('in %s', (_, spec) => {
    it.each(['es', 'en'] as const)(
      'is complete before scripts run: %s',
      (locale) => {
        const html = renderToString(
          <ChainBuilderLab spec={spec} locale={locale} />,
        )
        const page = new DOMParser().parseFromString(html, 'text/html')
        const text = page.body.textContent
        for (const key of ['title', 'task', 'remove'] as const)
          expect(text).toContain(CHAIN_BUILDER_TEXT[key][locale])
        expect(text).toContain(KIND_TEXT[spec.connectorKind].simulated[locale])
        for (const { name } of spec.connectors)
          expect(text).toContain(name[locale])
        for (const { text: job } of spec.orders)
          expect(text).toContain(job[locale])
        const [narrow, wide] = page.querySelectorAll('[role="img"] svg')
        for (const svg of [narrow, wide])
          expect(svg?.outerHTML).not.toMatch(/opacity: ?0/)
        expect(html).not.toMatch(/undefined|NaN|\{\w+\}/)
      },
    )

    it('goes from start to goal, one job at a time', async () => {
      const { user, add, job, drawing } = show(spec)
      expect(screen.queryByText('Challenge complete.')).toBeNull()
      for (const { text, from, to } of spec.orders) {
        await user.click(job(text.en))
        const [chain = []] = findChains(spec.connectors, from, to)
        for (const id of chain) {
          const { name } = spec.connectors.find((item) => item.id === id) ?? {}
          add(name?.en ?? id).focus()
          await user.keyboard('{Enter}')
        }
        expect(drawing()).toContain('The chain is closed')
        screen.getByRole('radio', {
          name: new RegExp(`^${text.en} ?\\(solved`),
        })
      }
      screen.getByText('Challenge complete.')
      screen.getByText(spec.finding.en)
    })
  })

  it('changes the piece, its sample and the reading with each service', async () => {
    const { user, add, drawing, reading, container } = show()
    expect(drawing()).toContain('There is nothing between the two ends yet.')
    screen.getByText(sampleOf('audio-en'))

    await user.click(add('Amazon Transcribe'))
    expect(drawing()).toContain('Amazon Transcribe gives “Text in English”.')
    expect(reading()).toMatch(/^Amazon Transcribe took “Speech in English”/)
    screen.getByText(sampleOf('text-en'))

    await user.click(add('Amazon Translate'))
    const sample = screen.getByText(sampleOf('text-fr'))
    expect(sample).toHaveProperty('lang', 'fr')

    await user.click(add('Amazon Polly'))
    screen.getByText(sampleOf('audio-fr'))
    expect(reading()).toBe(services.orders[0]?.why.en)
    expect(container.textContent).toContain('Done: 1 of 6.')
  })

  it('stops the piece and says what the service takes', async () => {
    const { user, add, remove, drawing, reading } = show(services, 'es')
    await user.click(add('Amazon Polly'))
    expect(reading()).toBe(
      'Amazon Polly no pudo recibir «Voz en inglés». Aquí recibe texto. Quítelo y pruebe con otro.',
    )
    expect(drawing()).toContain('Una cruz indica que lo que llega no entra.')

    await user.click(add('Amazon Lex'))
    expect(drawing()).toMatch(/Amazon Lex se queda esperando\.$/)
    expect(reading()).toContain('Lo que agregó después se queda esperando.')

    await user.click(remove)
    await user.click(remove)
    expect(drawing()).toContain('Entre un extremo y otro todavía no hay nada.')
  })

  it('turns the services off at three and keeps the focus there', async () => {
    const { user, add, remove, clear, drawing } = show()
    expect(remove.getAttribute('aria-disabled')).toBe('true')
    const polly = add('Amazon Polly')
    for (let times = 0; times < 4; times += 1) await user.click(polly)
    expect(polly.getAttribute('aria-disabled')).toBe('true')
    expect(document.activeElement).toBe(polly)
    expect(drawing()?.match(/waiting/g)).toHaveLength(2)

    clear.focus()
    await user.keyboard('{Enter}')
    expect(document.activeElement).toBe(clear)
    expect(polly.hasAttribute('aria-disabled')).toBe(false)
  })

  it('finds a job as the reader left it', async () => {
    const { user, add, job, drawing } = show(models)
    const [first, second] = models.orders.map(({ text }) => text.en)
    await user.click(add('LLM (text only)'))
    await user.click(job(second ?? ''))
    expect(drawing()).toContain('There is nothing between the two ends yet.')
    await user.click(job(first ?? ''))
    expect(drawing()).toContain('LLM (text only): gives “Summary”.')
  })

  // A check that appears would wrap the job again and push the drawing down.
  it('has room for the check of a job before it is solved', async () => {
    const { user, add, job } = show(models)
    const { text } = models.orders[0] ?? { text: { en: '' } }
    const checks = () => job(text.en).closest('label')?.querySelectorAll('svg')
    expect(checks()).toHaveLength(1)
    await user.click(add('LLM (text only)'))
    expect(checks()).toHaveLength(1)
  })

  it('changes the job with the arrows of a phone', async () => {
    const { user } = show()
    const phone = within(screen.getByRole('group', { name: 'Jobs' }))
    await user.click(phone.getByRole('button', { name: 'Next case' }))
    phone.getByText(services.orders[1]?.text.en ?? '')
    phone.getByText('Case 2 of 6, solved: 0')
  })

  it('says which connectors it has, services or models', () => {
    show(services, 'es')
    screen.getByRole('group', { name: 'Agregue un servicio (hasta 3)' })
    show(models, 'en')
    screen.getByRole('group', { name: 'Add a model (up to 3)' })
  })

  it('shows the end at once to a reader who asked for less motion', async () => {
    stubLessMotion()
    const { user, add, job } = show()
    await user.click(job(services.orders[3]?.text.en ?? ''))
    await user.click(add('Amazon Rekognition'))
    await vi.waitFor(() =>
      expect(screen.getByRole('img').innerHTML).not.toMatch(/opacity: ?0/),
    )
  })

  it('names every control for an agent, which can do a job', async () => {
    const agent = createAgent()
    const { drawing } = show()
    for (const { label, component, ref } of agent.snapshot())
      expect(label, `${component} ${ref}`).toBeTruthy()
    const { ok, error } = await agent.act({
      steps: ['Amazon Transcribe', 'Amazon Translate', 'Amazon Polly'].map(
        (ref) => ({ ref, action: 'press' }),
      ),
    })
    expect(ok, error?.message).toBe(true)
    expect(drawing()).toContain('The chain is closed')
  })
})
