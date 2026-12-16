import { useEffect, useRef } from 'react'

/**
 * On a page that arrives as HTML nobody sets the value of a range input, so its
 * `value` attribute moves the handle without React noticing. React then ignores
 * a screen reader that goes back to the first value. Setting it once fixes it.
 */
export const useRangeValue = () => {
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const input = ref.current?.querySelector<HTMLInputElement>(
      'input[type="range"]',
    )
    if (!input) return
    const { value } = input
    input.value = value
  }, [])
  return ref
}
