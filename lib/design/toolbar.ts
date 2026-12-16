import {
  createRovingFocus,
  definePrimitive,
  nearestInDirection,
  selects,
} from '@ui-sdk/core'
import type { RovingFocusMoveContext } from '@ui-sdk/core'

type ToolbarOptions = {
  /** The value of the button that Tab lands on, marked as the current one. */
  current?: string
}

/** Where a key goes: along the buttons, or up and down between their rows. */
const move = (
  event: KeyboardEvent,
  { from, items }: RovingFocusMoveContext,
): string | undefined => {
  if (event.ctrlKey || event.metaKey) return undefined
  const index = items.findIndex((item) => item.key === from.key)
  const row = (step: number) =>
    nearestInDirection(
      from.el.getBoundingClientRect(),
      items
        .filter((item) => item.key !== from.key)
        .map(({ key, el }) => ({ key, rect: el.getBoundingClientRect() })),
      [0, step],
      // At the first or last row too, the page stays where it is.
    ) ?? from.key
  switch (event.key) {
    case 'ArrowLeft':
      return items.at(index - 1)?.key
    case 'ArrowRight':
      return items.at((index + 1) % items.length)?.key
    case 'ArrowUp':
      return row(-1)
    case 'ArrowDown':
      return row(1)
    case 'Home':
      return items[0]?.key
    case 'End':
      return items.at(-1)?.key
    default:
      return undefined
  }
}

/**
 * UI SDK's own toolbar returns to the button focused last and moves along one
 * line. This one returns to the current button and has rows.
 */
export const toolbar = definePrimitive({
  name: 'toolbar',
  options: { current: 'string' },
  state: ({ current }: ToolbarOptions) => ({
    current: current ?? null,
    focused: null as string | null,
  }),
  sync: ({ current }) => ({ current: current ?? null }),
  api: (context) => ({
    roving: createRovingFocus(context, {
      slot: 'button',
      key: 'focused',
      remember: false,
      preferred: ({ key }) => key === context.store.get().current,
      claims: ({ current }, { key }) => current === null || key === current,
      move,
    }),
  }),
  slots: (slot) => ({
    root: slot({
      role: 'toolbar',
      keys: { none: 'Its buttons handle them.' },
      attrs: () => ({ 'aria-orientation': 'horizontal' }),
    }),
    button: slot<{ value: string }>({
      props: { value: 'string' },
      selects: selects({
        current: ({ key }) => [key],
        focused: ({ key }) => [key, null],
      }),
      attrs: (state, part) => ({
        type: 'button',
        tabindex: part.api.roving.tabIndex(state, part),
        'aria-current': part.key === state.current ? 'true' : undefined,
      }),
      on: {
        keydown: (event, { el, api }) => {
          if (el) api.roving.keydown(event, el)
        },
      },
      bind: (el, part) => part.api.roving.bind(el, part),
    }),
  }),
})
