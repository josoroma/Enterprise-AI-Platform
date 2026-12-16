import { describe, expect, it } from 'vitest'

import {
  fillText,
  localePath,
  splitLocale,
  switchLocalePath,
} from '@/lib/i18n/utils'

describe('localePath', () => {
  it.each([
    ['/', 'es', '/'],
    ['/', 'en', '/en/'],
    ['/about/', 'es', '/about/'],
    ['about', 'en', '/en/about/'],
  ] as const)('%s in %s is %s', (path, locale, expected) => {
    expect(localePath(path, locale)).toBe(expected)
  })
})

describe('switchLocalePath', () => {
  it('keeps the reader on the same page, both ways', () => {
    expect(switchLocalePath('/course/module/lesson/', 'en')).toBe(
      '/en/course/module/lesson/',
    )
    expect(switchLocalePath('/en/course/module/lesson/', 'es')).toBe(
      '/course/module/lesson/',
    )
    expect(switchLocalePath('/course/practice-exam/', 'en')).toBe(
      '/en/course/practice-exam/',
    )
    expect(switchLocalePath('/en/', 'es')).toBe('/')
  })

  it('does not mistake a path that starts with "en" for the prefix', () => {
    expect(splitLocale('/engineering/')).toEqual({
      locale: 'es',
      path: '/engineering/',
    })
  })
})

describe('fillText', () => {
  it('fills every slot, zero included', () => {
    expect(fillText('{right} de {total}', { right: 0, total: 5 })).toBe(
      '0 de 5',
    )
  })

  it('leaves a slot without a value visible', () => {
    expect(fillText('{right} de {total}', { right: 1 })).toBe('1 de {total}')
  })
})
