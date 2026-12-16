import type { KeyboardEvent } from 'react'

/** What makes a shape of the drawing work as a button. */
export const pressHandlers = (onPress: () => void) => ({
  onClick: onPress,
  onKeyDown: (event: KeyboardEvent) => {
    if (event.key !== 'Enter' && event.key !== ' ') return
    event.preventDefault()
    if (!event.repeat) onPress()
  },
})
