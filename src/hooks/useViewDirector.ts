import { useEffect, useRef } from 'react'
import { runTransition } from '../lib/transitions'
import { useUiStore } from '../store/useUiStore'
import type { Viewport } from '../types/scene'

/** Watches the store: when somewhere new is requested, plays the camera move, then confirms arrival. */
export function useViewDirector(viewport: Viewport) {
  const pending = useUiStore((state) => state.pending)
  const sizeRef = useRef(viewport)
  sizeRef.current = viewport

  useEffect(() => {
    if (!pending) return
    const { view, arrive } = useUiStore.getState()
    const { width, height } = sizeRef.current
    const tl = runTransition(view, pending, width, height)
    if (!tl) return arrive(view)
    tl.eventCallback('onComplete', () => arrive(pending))
    return () => {
      tl.eventCallback('onComplete', null)
    }
  }, [pending])
}
