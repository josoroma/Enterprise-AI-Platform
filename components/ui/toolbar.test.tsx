// @vitest-environment jsdom
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { prerender } from 'react-dom/static'
import { beforeEach, describe, expect, it } from 'vitest'

import { Toolbar, ToolbarButton } from '@/components/ui/toolbar'

const COLUMNS = 4

/** Ten buttons on rows of four, between two others. */
const page = (current: string) => (
  <>
    <button>before</button>
    <Toolbar aria-label='Questions' current={current}>
      {Array.from({ length: 10 }, (_, index) => `${index + 1}`).map((value) => (
        <ToolbarButton
          key={value}
          aria-label={value}
          value={value}
          onClick={() => {}}
        >
          {value}
        </ToolbarButton>
      ))}
    </Toolbar>
    <button>after</button>
  </>
)

const focused = () => document.activeElement?.textContent
const button = (name: string) => screen.getByRole('button', { name })

/** jsdom has no layout, so each button says its place. */
const show = () => {
  const view = render(page('6'))
  const buttons = screen.getByRole('toolbar').querySelectorAll('button')
  buttons.forEach((item, index) => {
    const left = (index % COLUMNS) * 50
    const top = Math.floor(index / COLUMNS) * 50
    item.getBoundingClientRect = () => new DOMRect(left, top, 44, 44)
  })
  return view
}

describe('where Tab lands', () => {
  it('is the current button, in both directions', async () => {
    show()
    const user = userEvent.setup()
    button('before').focus()
    await user.tab()
    expect(focused()).toBe('6')
    await user.tab()
    expect(focused()).toBe('after')
    await user.tab({ shift: true })
    expect(focused()).toBe('6')
  })

  it('is one stop while the keys move, and then the current one again', async () => {
    show()
    const user = userEvent.setup()
    button('6').focus()
    await user.keyboard('{ArrowRight}{ArrowRight}')
    expect(focused()).toBe('8')
    await user.tab()
    expect(focused()).toBe('after')
    await user.tab({ shift: true })
    expect(focused()).toBe('6')
  })

  it('follows the current button', async () => {
    const { rerender } = show()
    const user = userEvent.setup()
    button('3').focus()
    button('before').focus()
    rerender(page('7'))
    expect(button('7').getAttribute('aria-current')).toBe('true')
    expect(button('6').getAttribute('aria-current')).toBeNull()
    await user.tab()
    expect(focused()).toBe('7')
  })

  it('is right before any script runs', async () => {
    const { prelude } = await prerender(page('6'))
    const html = document.createElement('div')
    html.innerHTML = await new Response(prelude).text()
    const stops = html.querySelectorAll('[role=toolbar] [tabindex="0"]')
    expect([...stops].map((item) => item.textContent)).toEqual(['6'])
  })
})

describe('the keys', () => {
  beforeEach(() => void show())
  const press = (from: string, key: string, options = {}) => {
    button(from).focus()
    const goesOn = fireEvent.keyDown(button(from), { key, ...options })
    return { at: focused(), goesOn }
  }

  it('go along the buttons, and around the ends', () => {
    expect(press('2', 'ArrowRight').at).toBe('3')
    expect(press('4', 'ArrowRight').at).toBe('5')
    expect(press('2', 'ArrowLeft').at).toBe('1')
    expect(press('1', 'ArrowLeft').at).toBe('10')
    expect(press('10', 'ArrowRight').at).toBe('1')
    expect(press('5', 'Home').at).toBe('1')
    expect(press('5', 'End').at).toBe('10')
  })

  it('go to the row above or below', () => {
    expect(press('2', 'ArrowDown').at).toBe('6')
    expect(press('6', 'ArrowUp').at).toBe('2')
    expect(press('5', 'ArrowDown').at).toBe('9')
  })

  it('stay at the first and last row without scrolling the page', () => {
    expect(press('2', 'ArrowUp')).toEqual({ at: '2', goesOn: false })
    expect(press('9', 'ArrowDown')).toEqual({ at: '9', goesOn: false })
  })

  it('leave the shortcuts of the browser alone', () => {
    expect(press('2', 'ArrowDown', { metaKey: true })).toEqual({
      at: '2',
      goesOn: true,
    })
    expect(press('2', 'a').goesOn).toBe(true)
  })
})
