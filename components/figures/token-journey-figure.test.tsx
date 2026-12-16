// @vitest-environment jsdom
import { readFileSync } from 'node:fs'

import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import { TokenJourneyFigure } from '@/components/figures/token-journey-figure'
import { LAB_TEXT } from '@/lib/labs/constants'
import { TOKEN_JOURNEY_TEXT } from '@/lib/labs/token-journey/constants'
import { stubLessMotion } from '@/lib/testing/browser-stubs'

let scrollTo: (visible: boolean) => void = () => {}

beforeEach(() => {
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(notify: (entries: { isIntersecting: boolean }[]) => void) {
        scrollTo = (isIntersecting) => act(() => notify([{ isIntersecting }]))
      }
      observe() {}
      disconnect() {}
    },
  )
})

afterEach(() => vi.unstubAllGlobals())

const isPlaying = () => screen.getByRole('figure').hasAttribute('data-playing')

describe('TokenJourneyFigure', () => {
  it.each(['es', 'en'] as const)(
    'is one image with a full description in %s',
    (locale) => {
      render(<TokenJourneyFigure locale={locale} caption='A caption' />)
      expect(screen.getAllByRole('img')).toHaveLength(1)
      screen.getByRole('img', { name: TOKEN_JOURNEY_TEXT.description[locale] })
      screen.getByText('A caption')
    },
  )

  it('runs only on screen, and stops and resumes from the keyboard', async () => {
    const user = userEvent.setup()
    render(<TokenJourneyFigure locale='es' caption='Un pie' />)
    expect(isPlaying()).toBe(false)

    scrollTo(true)
    expect(isPlaying()).toBe(true)

    await user.tab()
    expect(document.activeElement).toBe(
      screen.getByRole('button', { name: LAB_TEXT.pause.es }),
    )
    await user.keyboard('{Enter}')
    expect(isPlaying()).toBe(false)

    await user.click(screen.getByRole('button', { name: LAB_TEXT.play.es }))
    expect(isPlaying()).toBe(true)

    scrollTo(false)
    expect(isPlaying()).toBe(false)
  })

  it('stays complete, with nothing to pause, when motion is reduced', () => {
    stubLessMotion()
    render(<TokenJourneyFigure locale='en' caption='A caption' />)
    scrollTo(true)
    expect(isPlaying()).toBe(false)
    expect(screen.queryByRole('button')).toBeNull()
  })
})

describe('the loop', () => {
  const css = readFileSync(
    'components/figures/token-journey.module.css',
    'utf8',
  )
  const keyframes = [...css.matchAll(/@keyframes ([\w-]+) \{([\s\S]*?)\n\}/g)]

  it('starts and ends every animation on the complete picture', () => {
    expect(keyframes.length).toBeGreaterThan(0)
    for (const [, name, body = ''] of keyframes) {
      const whole = body
        .split('}')
        .find((frame) => /(^|\s)0%,/.test(frame) && /\b100% \{/.test(frame))
      expect(whole, name).toBeDefined()
      expect(whole, name).not.toMatch(/opacity: 0;|translate|dashoffset: 1/)
    }
  })

  it('lasts between 6 and 12 seconds', () => {
    const seconds = Number(/animation-duration: ([\d.]+)s/.exec(css)?.[1])
    expect(seconds).toBeGreaterThanOrEqual(6)
    expect(seconds).toBeLessThanOrEqual(12)
  })
})
