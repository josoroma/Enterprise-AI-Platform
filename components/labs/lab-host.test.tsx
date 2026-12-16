// @vitest-environment jsdom
import type { ReactNode } from 'react'
import { prerender } from 'react-dom/static'
import { describe, expect, it, vi } from 'vitest'

import { FigureHost } from '@/components/figures/figure-host'
import { LabHost } from '@/components/labs/lab-host'
import { LOCALES } from '@/lib/i18n/constants'
import { LAB_TEXT } from '@/lib/labs/constants'
import { LAB_USES } from '@/lib/testing/lab-sample'

// The version Next.js uses in the app folder, instead of the one for pages/.
vi.mock('next/dynamic', async () => {
  const { default: dynamic } = await import('next/dist/shared/lib/app-dynamic')
  return { default: dynamic }
})

/** The page as it arrives, before any script runs. */
const staticPage = async (host: ReactNode) => {
  const { prelude } = await prerender(<main>{host}</main>)
  const html = await new Response(prelude).text()
  return new DOMParser().parseFromString(html, 'text/html')
}

/** React would put what is behind a Suspense boundary after the page, hidden. */
const isWhole = (page: Document) => page.querySelector('[hidden]') === null

describe('a lab in the static page', () => {
  it.each(
    LAB_USES.flatMap(({ lesson, section = '', spec }) =>
      LOCALES.map((locale) => ({
        lab: spec.id,
        lesson,
        section,
        locale,
        spec,
      })),
    ),
  )('$lab in $lesson $section, $locale', async ({ locale, spec }) => {
    const page = await staticPage(<LabHost lab={spec} locale={locale} />)
    const lab = page.querySelector('main > section')
    const title = lab?.querySelector('h3')?.textContent
    expect(title).toBeTruthy()
    expect(lab?.getAttribute('aria-label')).toBe(
      `${LAB_TEXT.kind[locale]}: ${title}`,
    )
    expect(lab?.textContent).toContain(LAB_TEXT.reading[locale])
    expect(isWhole(page)).toBe(true)
    // A slot nobody filled, or a place in the drawing nobody worked out.
    expect(lab?.outerHTML).not.toMatch(/\bundefined\b|\bNaN\b|\[object /)
  })
})

describe('a figure in the static page', () => {
  it('shows its caption without running a script', async () => {
    const page = await staticPage(
      <FigureHost locale='es' figure='token-journey' caption='Un pie' />,
    )
    expect(page.querySelector('main')?.textContent).toContain('Un pie')
    expect(isWhole(page)).toBe(true)
  })
})
