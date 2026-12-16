// @vitest-environment jsdom
import { act, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type * as Motion from 'motion/react'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'

import { ResearchTeamLab } from '@/components/labs/research-team-lab'
import { LOCALES } from '@/lib/i18n/constants'
import type { Locale } from '@/lib/i18n/types'
import { fillText } from '@/lib/i18n/utils'
import { LAB_TEXT } from '@/lib/labs/constants'
import { RESEARCH_TEAM_TEXT } from '@/lib/labs/research-team/constants'
import type { ResearchTeamSpec } from '@/lib/labs/research-team/schema'
import { evenPlan } from '@/lib/labs/research-team/utils'
import { stubBrowser } from '@/lib/testing/browser-stubs'
import { LAB_USES, labSample } from '@/lib/testing/lab-sample'

type Moving = { onUpdate: (at: number) => void; onComplete: () => void }

/** A round on its way, which a test moves by hand instead of waiting for it. */
const motion = vi.hoisted(() => ({
  still: true,
  moving: null as Moving | null,
}))

vi.mock('motion/react', async (original) => ({
  ...(await original<typeof Motion>()),
  animate: (_from: number, _to: number, moving: Moving) => {
    motion.moving = moving
    return {
      stop: () => {
        motion.moving = null
      },
    }
  },
}))

vi.mock('@/hooks/use-less-motion', () => ({
  useLessMotion: () => motion.still,
}))

beforeAll(() => {
  stubBrowser()
})
afterEach(() => {
  motion.still = true
  motion.moving = null
})

const noise = labSample('research-team', 'coordinator-and-subagents')

const open = (spec: ResearchTeamSpec, locale: Locale = 'en') => {
  const { container } = render(<ResearchTeamLab spec={spec} locale={locale} />)
  const user = userEvent.setup()
  const say = (key: keyof typeof RESEARCH_TEAM_TEXT) =>
    RESEARCH_TEAM_TEXT[key][locale]
  // The narrow drawing comes first. CSS, which jsdom does not read, shows one.
  const svg = () => {
    const [drawing] = container.querySelectorAll<SVGSVGElement>(
      'svg[viewBox="0 0 310 372"]',
    )
    if (!drawing) throw new Error('There is no drawing')
    return drawing
  }
  const place = (name: string) => {
    const found = svg().querySelector<SVGElement>(`[data-place="${name}"]`)
    if (!found) throw new Error(`There is no ${name}`)
    return found
  }
  const part = (id: string) =>
    place(`part-${spec.parts.findIndex((item) => item.id === id)}`)
  const button = (name: string | RegExp) => screen.getByRole('button', { name })
  return {
    user,
    say,
    svg,
    part,
    button,
    agent: (index: number) => place(`agent-${index}`),
    press: (name: string | RegExp) => user.click(button(name)),
    goTo: (stage: 'report' | 'division' | 'gaps' | 'question') =>
      user.click(button(new RegExp(`^\\d\\. ${say(stage)}`))),
    reading: () =>
      screen.getByText(LAB_TEXT.reading[locale]).parentElement?.textContent ??
      '',
    goal: () =>
      screen.getByText(
        new RegExp(
          `^(${LAB_TEXT.goal[locale]}|${LAB_TEXT.goalReached[locale]})\\.`,
        ),
      ).parentElement?.textContent ?? '',
  }
}

type Lab = ReturnType<typeof open>

/** Turns the first split into an even one, with a finger. */
const splitEvenly = async (lab: Lab, spec: ResearchTeamSpec) => {
  for (const [agent, own] of evenPlan(spec).entries()) {
    await lab.user.click(lab.agent(agent))
    const before = spec.first[agent] ?? []
    for (const id of [
      ...before.filter((item) => !own.includes(item)),
      ...own.filter((item) => !before.includes(item)),
    ])
      await lab.user.click(lab.part(id))
  }
}

describe.each(
  LAB_USES.flatMap(({ lesson, spec }) =>
    spec.id === 'research-team'
      ? LOCALES.map((locale) => ({ lesson, locale, spec }))
      : [],
  ),
)('the whole lab in $lesson, $locale', ({ spec, locale }) => {
  it('goes from the first report to the challenge', async () => {
    const lab = open(spec, locale)
    const next = lab.say('next')
    expect(lab.goal()).toContain(LAB_TEXT.goal[locale])
    await lab.press(new RegExp(`^${lab.say('blameDivision')}`))
    await lab.press(next)
    await splitEvenly(lab, spec)
    await lab.press(lab.say('send'))
    await lab.press(next)
    for (const { part } of spec.weak) await lab.user.click(lab.part(part))
    await lab.press(lab.say('send'))
    await lab.press(next)
    expect(lab.goal()).not.toContain(LAB_TEXT.goalReached[locale])
    await lab.press(new RegExp(`^${lab.say('callOne')}`))
    expect(lab.goal()).toContain(LAB_TEXT.goalReached[locale])
    expect(lab.goal()).toContain(spec.finding[locale])
    expect(lab.reading()).toContain(spec.short.answer[locale])
  })
})

describe('an answer', () => {
  it('is marked right or wrong at once, and can be tried again', async () => {
    const lab = open(noise)
    await lab.press('The searches')
    const wrong = lab.button(/^The searches/)
    expect(wrong.getAttribute('aria-pressed')).toBe('true')
    expect(within(wrong).getByText('wrong')).toBeTruthy()
    expect(lab.reading()).toContain('36 searches')
    expect(screen.queryByRole('button', { name: 'Next' })).toBeNull()
    await lab.press('The split')
    expect(within(lab.button(/^The split/)).getByText('right')).toBeTruthy()
    expect(lab.button(/^The searches/).getAttribute('aria-pressed')).toBe(
      'false',
    )
    expect(lab.button('Next')).toBeTruthy()
  })
})

describe('the map', () => {
  it('is a picture while there is nothing to split', () => {
    const lab = open(noise)
    expect(lab.svg().getAttribute('role')).toBe('img')
    expect(lab.svg().querySelector('[tabindex]')).toBeNull()
    expect(lab.svg().getAttribute('aria-label')).toContain(
      'Sleep and health: empty',
    )
  })

  it('gives a part to the chosen subagent and takes it back', async () => {
    const lab = open(noise)
    await lab.goTo('division')
    expect(lab.part('traffic').getAttribute('aria-pressed')).toBe('false')
    await lab.user.click(lab.part('traffic'))
    expect(lab.part('traffic').getAttribute('aria-pressed')).toBe('true')
    expect(lab.part('traffic').getAttribute('aria-label')).toBe(
      'Traffic and motorbikes: A will search it',
    )
    await lab.user.click(lab.agent(1))
    expect(lab.agent(1).getAttribute('aria-checked')).toBe('true')
    expect(lab.part('traffic').getAttribute('aria-pressed')).toBe('false')
    await lab.user.click(lab.part('traffic'))
    expect(lab.part('traffic').getAttribute('aria-label')).toBe(
      'Traffic and motorbikes: A and B will search it, repeated',
    )
    await lab.user.click(lab.part('traffic'))
    expect(lab.part('traffic').getAttribute('aria-label')).toBe(
      'Traffic and motorbikes: A will search it',
    )
  })

  it('is one stop for Tab, and the arrows move over it', async () => {
    const lab = open(noise)
    await lab.goTo('division')
    expect(lab.svg().querySelectorAll('[tabindex="0"]')).toHaveLength(2)
    act(() => lab.part('bars').focus())
    await lab.user.keyboard('{ArrowDown}{ArrowRight}')
    expect(document.activeElement).toBe(lab.part('garbage'))
    expect(lab.part('garbage').getAttribute('tabindex')).toBe('0')
    await lab.user.keyboard(' ')
    expect(lab.part('garbage').getAttribute('aria-pressed')).toBe('true')
    await lab.user.keyboard('{Enter}')
    expect(lab.part('garbage').getAttribute('aria-pressed')).toBe('false')
  })

  it('lets the arrows choose a subagent', async () => {
    const lab = open(noise)
    await lab.goTo('division')
    act(() => lab.agent(0).focus())
    await lab.user.keyboard('{ArrowRight}')
    expect(document.activeElement).toBe(lab.agent(1))
    expect(lab.agent(1).getAttribute('aria-checked')).toBe('true')
    expect(lab.agent(0).getAttribute('tabindex')).toBe('-1')
  })
})

describe('sending the briefs', () => {
  it('waits for a change after a split that failed', async () => {
    const lab = open(noise)
    await lab.goTo('division')
    await lab.press('Send the briefs')
    expect(lab.reading()).toContain('6 empty parts')
    const send = lab.button('Send the briefs')
    expect(send.getAttribute('aria-disabled')).toBe('true')
    await lab.user.click(lab.part('traffic'))
    expect(send.getAttribute('aria-disabled')).not.toBe('true')
  })

  it('needs somebody to send in the second round', async () => {
    const lab = open(noise)
    await lab.goTo('gaps')
    expect(lab.button('Send the briefs').getAttribute('aria-disabled')).toBe(
      'true',
    )
  })
})

describe('moving on', () => {
  it('takes the focus to the story of the next stage', async () => {
    const lab = open(noise)
    await lab.press('The split')
    await lab.press('Next')
    expect(document.activeElement?.textContent).toBe(
      fillText(RESEARCH_TEAM_TEXT.divisionStory.en, { need: 3, budget: 12 }),
    )
  })

  it('starts over from the first stage', async () => {
    const lab = open(noise)
    const restart = lab.button(LAB_TEXT.restart.en)
    expect(restart.getAttribute('aria-disabled')).toBe('true')
    await lab.press('The split')
    await lab.press('Next')
    await lab.user.click(lab.part('traffic'))
    await lab.user.click(restart)
    expect(lab.button('The split').getAttribute('aria-pressed')).toBe('false')
    expect(lab.goal()).toContain('Solved: 0')
    await lab.goTo('division')
    expect(lab.part('traffic').getAttribute('aria-pressed')).toBe('false')
  })
})

describe('motion', () => {
  const filled = (lab: Lab) =>
    lab
      .svg()
      .getAttribute('aria-label')
      ?.match(/3 of 3 sources/g)?.length ?? 0

  it('fills the map as the sources arrive', async () => {
    motion.still = false
    const lab = open(noise)
    await lab.goTo('division')
    await lab.press('Send the briefs')
    expect(filled(lab)).toBe(0)
    // The answer does not wait for the drawing.
    expect(lab.reading()).toContain('6 empty parts')
    act(() => motion.moving?.onUpdate(0.95))
    expect(filled(lab)).toBeGreaterThan(0)
    act(() => motion.moving?.onComplete())
    expect(filled(lab)).toBe(3)
  })

  it('gives way to the next touch', async () => {
    motion.still = false
    const lab = open(noise)
    await lab.goTo('division')
    await lab.press('Send the briefs')
    await lab.user.click(lab.part('traffic'))
    expect(lab.part('traffic').getAttribute('aria-pressed')).toBe('true')
    await lab.user.click(lab.part('traffic'))
    expect(motion.moving).toBeNull()
  })

  it('shows the end at once to a reader who wants less of it', async () => {
    const lab = open(noise)
    await lab.goTo('division')
    await lab.press('Send the briefs')
    expect(motion.moving).toBeNull()
    expect(filled(lab)).toBe(3)
  })
})
