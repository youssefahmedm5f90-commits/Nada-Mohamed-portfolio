import { useEffect, useRef } from 'react'
import type { PointerNorm } from '../types/scene'

/** Mouse position as -1..1 on each axis. Stored in a ref: reading it costs nothing. */
export function usePointerParallax() {
  const pointerRef = useRef<PointerNorm>({ x: 0, y: 0 })

  useEffect(() => {
    const onMove = (event: PointerEvent) => {
      pointerRef.current = {
        x: (event.clientX / window.innerWidth - 0.5) * 2,
        y: (event.clientY / window.innerHeight - 0.5) * 2,
      }
    }
    const onLeave = () => {
      pointerRef.current = { x: 0, y: 0 }
    }
    window.addEventListener('pointermove', onMove)
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return pointerRef
}
