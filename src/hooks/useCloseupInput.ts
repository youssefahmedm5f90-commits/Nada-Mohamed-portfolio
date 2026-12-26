import { useEffect } from 'react'
import { Observer } from '../lib/gsap'
import { useUiStore } from '../store/useUiStore'
import type { View } from '../store/useUiStore'

/**
 * Controls while looking at a close-up (laptop or notebook).
 * Scroll / swipe down (or Enter, Space, ArrowDown) goes closer (`forward`). Scroll up (or Esc) goes back to the meadow.
 */
export function useCloseupInput(enabled: boolean, forward: View) {
  const navigate = useUiStore((state) => state.navigate)

  useEffect(() => {
    if (!enabled) return
    // wheelSpeed -1 makes "scroll down" and "swipe up" both mean "forward".
    const observer = Observer.create({
      target: window,
      type: 'wheel,touch',
      wheelSpeed: -1,
      tolerance: 10,
      preventDefault: true,
      onUp: () => navigate(forward),
      onDown: () => navigate('home'),
    })
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(event.key)) {
        event.preventDefault()
        navigate(forward)
      } else if (['ArrowUp', 'PageUp', 'Escape'].includes(event.key)) {
        event.preventDefault()
        navigate('home')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      observer.kill()
      window.removeEventListener('keydown', onKey)
    }
  }, [enabled, navigate])
}
