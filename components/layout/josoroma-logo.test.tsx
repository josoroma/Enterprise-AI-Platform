// @vitest-environment jsdom
import { readFileSync } from 'node:fs'

import { render } from '@testing-library/react'
import { expect, test } from 'vitest'

import { JosoromaLogo } from '@/components/layout/josoroma-logo'

const given = readFileSync('docs/design/design-common.md', 'utf8')

/** Every shape with the fill it ends up with, its own or its group's. */
const shapes = (root: ParentNode) =>
  [...root.querySelectorAll('path')].map((path) => ({
    d: path.getAttribute('d'),
    fill: path.closest('[fill]')?.getAttribute('fill'),
    rule: path.closest('[fill-rule]')?.getAttribute('fill-rule'),
    transform: path.closest('[transform]')?.getAttribute('transform'),
  }))

const givenLogo = () => {
  const page = document.createElement('div')
  page.innerHTML =
    /<svg[^>]*josoroma-logo[\s\S]*?<\/svg>/.exec(given)?.[0] ?? ''
  const logo = page.querySelector('svg')
  if (!logo) throw new Error('The design document has no logo')
  return logo
}

test('the logo is drawn exactly as the design document gives it', () => {
  const { container } = render(<JosoromaLogo />)
  const logo = container.querySelector('svg')
  const original = givenLogo()
  expect(shapes(original)).toHaveLength(8)
  expect(shapes(container)).toEqual(shapes(original))
  for (const name of ['viewBox', 'role', 'aria-labelledby'])
    expect(logo?.getAttribute(name)).toBe(original.getAttribute(name))
  for (const tag of ['title', 'desc']) {
    const label = logo?.querySelector(tag)
    const originalLabel = original.querySelector(tag)
    expect(label?.id).toBe(originalLabel?.id)
    expect(label?.textContent).toBe(
      originalLabel?.textContent.replace(/\s+/g, ' ').trim(),
    )
  }
})

test('the site icon is the J of the logo, in its magenta', () => {
  const icon = readFileSync('app/icon.svg', 'utf8')
  const [letter] = shapes(givenLogo())
  expect(icon).toContain(`d="${letter?.d ?? ''}"`)
  expect(letter?.fill).toContain(/fill="([^"]+)"/.exec(icon)?.[1])
})
