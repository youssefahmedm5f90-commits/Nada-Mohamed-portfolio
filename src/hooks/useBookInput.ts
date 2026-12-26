import { useEffect, useRef } from 'react'
import { Observer } from '../lib/gsap'
import { useUiStore } from '../store/useUiStore'

interface Params {
  enabled: boolean
  next: () => boolean | void
  prev: () => boolean | void
  atStart: boolean
}

/** Wheel and keys for the book. Scroll down = next page. Scroll up on the first page puts the book back on the ground. */
export function useBookInput({ enabled, next, prev, atStart }: Params) {
  const navigate = useUiStore((state) => state.navigate)
  const enteredAt = useRef(0)
  const startRef = useRef(atStart)
  startRef.current = atStart

  useEffect(() => {
    if (!enabled) return
    enteredAt.current = performance.now()
    const ready = () => performance.now() - enteredAt.current > 900
    const forward = () => ready() && next()
    const back = () => {
      if (!ready()) return
      if (startRef.current) navigate('notebook')
      else prev()
    }
    const observer = Observer.create({ target: window, type: 'wheel', wheelSpeed: -1, tolerance: 12, preventDefault: true, onUp: forward, onDown: back })
    const onKey = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(event.key)) {
        event.preventDefault()
        forward()
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(event.key)) {
        event.preventDefault()
        back()
      } else if (event.key === 'Escape') navigate('notebook')
    }
    window.addEventListener('keydown', onKey)
    return () => {
      observer.kill()
      window.removeEventListener('keydown', onKey)
    }
  }, [enabled, next, prev, navigate])
}
