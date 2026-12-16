import { vi } from 'vitest'

/** What UI SDK and the pages ask of a browser and jsdom does not have. */
export const stubBrowser = () => {
  Element.prototype.getAnimations = () => []
  Element.prototype.scrollIntoView = () => {}
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
}

/** Opens dialogs, menus and popovers, which jsdom has no top layer for. */
export const stubPopover = () => {
  stubBrowser()
  HTMLElement.prototype.showPopover = () => {}
  HTMLElement.prototype.hidePopover = () => {}
  Element.prototype.checkVisibility = () => true
  const style = document.createElement('style')
  style.textContent = '[popover] { display: block !important }'
  document.head.append(style)
}

/** A reader who asked for less motion. `vi.unstubAllGlobals()` undoes it. */
export const stubLessMotion = () =>
  vi.stubGlobal('matchMedia', (media: string) => ({
    media,
    matches: media === '(prefers-reduced-motion: reduce)',
    addEventListener: () => {},
    removeEventListener: () => {},
  }))
