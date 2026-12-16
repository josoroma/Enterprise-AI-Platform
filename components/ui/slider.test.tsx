// @vitest-environment jsdom
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { renderToString } from 'react-dom/server'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { Slider } from '@/components/ui/slider'
import { stubBrowser } from '@/lib/testing/browser-stubs'

beforeAll(stubBrowser)

const show = (step?: number) => {
  const onValueChange = vi.fn()
  render(
    <Slider
      label='Requests'
      display='200 a month'
      value={200}
      min={0}
      max={1000}
      step={step}
      locale='en'
      onValueChange={onValueChange}
    />,
  )
  screen.getByRole('slider').focus()
  return { onValueChange, user: userEvent.setup() }
}

describe('Slider', () => {
  it('reads its value in words', () => {
    show()
    const slider = screen.getByRole('slider', { name: 'Requests' })
    expect(slider.getAttribute('aria-valuetext')).toBe('200 a month')
  })

  it.each([
    [undefined, 201],
    [50, 250],
  ])('moves an arrow key by its step: %s', async (step, next) => {
    const { onValueChange, user } = show(step)
    await user.keyboard('{ArrowRight}')
    expect(onValueChange.mock.calls).toEqual([[next]])
  })

  it('hears a screen reader go back to the first value after a button moved it', () => {
    const onValueChange = vi.fn()
    const at = (value: number) => (
      <Slider
        label='Step'
        display={`Step ${value}`}
        value={value}
        min={0}
        max={5}
        locale='en'
        onValueChange={onValueChange}
      />
    )
    // As a reader gets it: HTML first, and React takes it over.
    const container = document.createElement('div')
    document.body.append(container)
    container.innerHTML = renderToString(at(0))
    const { rerender } = render(at(0), { container, hydrate: true })
    rerender(at(1))
    // Natively: fireEvent makes React notice a change it would have missed.
    const slider = screen.getByRole('slider')
    Object.getOwnPropertyDescriptor(
      HTMLInputElement.prototype,
      'value',
    )?.set?.call(slider, '0')
    act(() => {
      slider.dispatchEvent(new Event('input', { bubbles: true }))
    })
    expect(onValueChange.mock.calls).toEqual([[0]])
  })
})
