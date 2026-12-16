// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { createAgent } from '@ui-sdk/react/agent'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ToolCheckpointLab } from '@/components/labs/tool-checkpoint-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { LAB_TEXT } from '@/lib/labs/constants'
import { TOOL_CHECKPOINT_TEXT as TEXT } from '@/lib/labs/tool-checkpoint/constants'
import type { ToolCheckpointSpec } from '@/lib/labs/tool-checkpoint/schema'
import type { Message, Place } from '@/lib/labs/tool-checkpoint/types'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { labSample } from '@/lib/testing/lab-sample'

type Moving = { onUpdate: (at: number) => void; onComplete: () => void }

/** A batch on its way, which a test moves by hand instead of waiting for it. */
const run = vi.hoisted(() => ({
  still: true,
  moving: null as Moving | null,
  stopped: 0,
}))

vi.mock('motion/react', async (original) => ({
  ...(await original<object>()),
  animate: (_from: number, _to: number, moving: Moving) => {
    run.moving = moving
    return {
      stop: () => {
        run.moving = null
        run.stopped += 1
      },
    }
  },
}))

vi.mock('@/hooks/use-less-motion', () => ({ useLessMotion: () => run.still }))

beforeAll(stubBrowser)
afterEach(() => {
  run.still = true
  run.moving = null
  run.stopped = 0
})

const ferries = labSample('tool-checkpoint', 'enforced-steps')
const theater = labSample('tool-checkpoint', 'agent-hooks')

/** A name with this inside, whatever marks it has. */
const has = (text: string) => (name: string) => name.includes(text)

const isChecked = (radio: HTMLElement) =>
  radio.getAttribute('aria-checked') === 'true' ||
  (radio instanceof HTMLInputElement && radio.checked)

const open = (spec: ToolCheckpointSpec, locale: Locale = 'es') => {
  const { container } = render(
    <ToolCheckpointLab spec={spec} locale={locale} />,
  )
  const user = userEvent.setup()
  const places = screen.getByRole('radiogroup', {
    name: TEXT.where[locale],
  })
  const messageOf = (id: Message) =>
    spec.rules.flatMap((rule) =>
      rule.kind === 'guard' ? [rule.message[id][locale]] : [],
    )[0] ?? ''
  return {
    user,
    container,
    places,
    place: (where: Place) =>
      user.click(
        within(places).getByRole('radio', { name: TEXT[where][locale] }),
      ),
    messages: () =>
      screen.queryByRole('radiogroup', { name: TEXT.message[locale] }),
    write: (id: Message) =>
      user.click(screen.getByRole('radio', { name: has(messageOf(id)) })),
    another: () =>
      user.click(
        screen.getByRole('button', {
          name: TEXT.another[locale].replace('{total}', '40'),
        }),
      ),
    /** The small drawing and the wide one. CSS hides one of them. */
    drawings: () =>
      screen
        .getAllByRole('img')
        .map((image) => image.getAttribute('aria-label')),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).nextElementSibling
        ?.textContent ?? '',
    record: () =>
      within(screen.getByRole('table'))
        .getAllByRole('row')
        .slice(1)
        .map((row) =>
          within(row)
            .getAllByRole('cell')
            .map(({ textContent }) => textContent),
        ),
  }
}

describe.each(LOCALES)('the lab in %s', (locale) => {
  it('opens on what happens without a rule', () => {
    const { drawings, reading } = open(ferries, locale)
    const [small, wide] = drawings()
    expect(small).toBe(wide)
    expect(small).toContain(TEXT.drawnNone[locale])
    expect(small).toContain('18')
    expect(reading()).toContain('18')
    expect(screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeNull()
  })

  it('meets the goal with a check before the tool and a clear message', async () => {
    const { place, write, messages, reading } = open(ferries, locale)
    expect(messages()).toBeNull()
    await place('before')
    expect(reading()).toContain('14')
    expect(screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeNull()
    await write('clear')
    expect(screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeTruthy()
    expect(screen.getByText(ferries.finding[locale])).toBeTruthy()
  })

  it('needs both rules in the theater', async () => {
    const { place, write, user } = open(theater, locale)
    await place('before')
    await write('clear')
    expect(screen.queryByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeNull()
    const [, dates] = theater.rules
    await user.click(
      screen.getByRole('radio', {
        name: has(dates?.rule[locale] ?? ''),
      }),
    )
    await place('after')
    expect(screen.getByText(`${LAB_TEXT.goalReached[locale]}.`)).toBeTruthy()
  })

  it('has a name for everything an agent can handle', () => {
    const agent = createAgent()
    open(theater, locale)
    const controls = agent.snapshot().filter(({ offPage }) => !offPage)
    expect(controls.length).toBeGreaterThan(0)
    for (const { label, component, ref } of controls)
      expect(label, `${component} ${ref}`).toBeTruthy()
  })
})

describe('what each place says', () => {
  it('explains why, in the drawing, under it and in the reading', async () => {
    const { place, drawings, reading } = open(ferries)
    const [rule] = ferries.rules
    if (rule?.kind !== 'guard') throw new Error('The ferries have a guard')
    for (const [where, count] of [
      ['prompt', 4],
      ['after', 18],
    ] as const) {
      await place(where)
      expect(drawings()[0]).toContain(`${count} sin verificar`)
      expect(
        screen.getAllByText(new RegExp(`^En ${count} de 40`)).length,
      ).toBeGreaterThan(0)
      expect(reading()).toContain(rule.answers[where].why.es)
      expect(reading()).toContain(rule.answers[where].example.es)
    }
  })

  it('can be touched in the drawing', async () => {
    const { user, container, places } = open(ferries)
    const wide = container.querySelectorAll('svg[role=img]').item(1)
    const spot = within(wide as HTMLElement).getByText(TEXT.after.es)
    await user.click(spot)
    expect(
      isChecked(within(places).getByRole('radio', { name: TEXT.after.es })),
    ).toBe(true)
  })

  it('moves with the arrow keys', async () => {
    const { user, places, drawings } = open(ferries)
    await user.tab()
    expect(document.activeElement).toBe(
      within(places).getByRole('radio', { name: TEXT.none.es }),
    )
    await user.keyboard('{ArrowRight}')
    expect(
      isChecked(within(places).getByRole('radio', { name: TEXT.prompt.es })),
    ).toBe(true)
    expect(drawings()[0]).toContain(TEXT.drawnPrompt.es)
  })
})

describe('the record', () => {
  it('compares the places batch by batch', async () => {
    const { place, another, record } = open(ferries)
    expect(record()).toEqual([['18'], ...Array(3).fill(['·sin probar'])])
    await place('prompt')
    await another()
    await place('before')
    await another()
    expect(record()).toEqual([
      ['18', '·sin probar', '·sin probar'],
      ['4', '5', '·sin probar'],
      ['·sin probar', '0', '0'],
      Array(3).fill('·sin probar'),
    ])
  })

  it('says it again when a batch ends like the one before', async () => {
    const { place, write, another, reading } = open(ferries)
    await place('before')
    await write('clear')
    const first = reading()
    await another()
    expect(reading()).not.toBe(first)
    expect(reading()).toContain('En 0 de 40')
  })
})

describe('a batch where nothing went wrong by chance', () => {
  it('does not tell a failure as one of its own', async () => {
    const { place, another, reading } = open(ferries)
    await place('prompt')
    for (let sent = 1; !reading().includes('En 0 de 40'); sent += 1) {
      if (sent > 20) throw new Error('No batch went well by chance')
      await another()
    }
    expect(reading()).toContain(TEXT.lucky.es)
    expect(reading()).not.toContain(TEXT.example.es.replace('{text}', ''))
    expect(reading()).toContain(TEXT.failing.es.replace('{text}', ''))
    expect(screen.queryByText(`${LAB_TEXT.goalReached.es}.`)).toBeNull()
  })
})

describe('a batch that moves', () => {
  const marks = (container: HTMLElement) => ({
    crosses: container.querySelectorAll('svg:nth-child(2) .stroke-destructive')
      .length,
  })

  it('answers at once and draws the way there', async () => {
    run.still = false
    const { container, place, reading } = open(ferries)
    const before = marks(container).crosses
    await place('prompt')
    expect(run.moving).not.toBeNull()
    expect(reading()).toContain('En 4 de 40')
    // Nobody has left Claude yet, so only the legend has a cross.
    expect(marks(container).crosses).toBe(1)
    act(() => run.moving?.onUpdate(60))
    act(() => run.moving?.onComplete())
    expect(marks(container).crosses).toBeGreaterThan(4)
    expect(marks(container).crosses).toBeLessThan(before)
  })

  it('takes another choice before it ends', async () => {
    run.still = false
    const { place, drawings } = open(ferries)
    await place('prompt')
    run.stopped = 0
    await place('after')
    expect(run.stopped).toBe(1)
    expect(drawings()[0]).toContain(TEXT.drawnAfter.es)
  })

  it('shows the end at once to who asked for less motion', async () => {
    const { container, place } = open(ferries)
    await place('prompt')
    expect(run.moving).toBeNull()
    expect(marks(container).crosses).toBeGreaterThan(4)
  })
})
