import { useEffect } from 'react'
import { homeIsInteractive } from '../store/useUiStore'
import type { SceneProgress } from './useSceneProgress'

/**
 * Mouse wheel / trackpad: one flick plays the whole zoom.
 * Scroll down at the close-up zooms out. Scroll up at the full scene zooms back in.
 * The wheel is only taken over while the meadow is showing, so every other page scrolls natively.
 */
export function useWheelFlick({ progressRef, animatingRef, goTo }: SceneProgress) {
  useEffect(() => {
    const onWheel = (event: WheelEvent) => {
      if (!homeIsInteractive()) return
      event.preventDefault()
      if (Math.abs(event.deltaY) < 6 || animatingRef.current) return
      if (event.deltaY > 0 && progressRef.current < 0.5) goTo(1)
      else if (event.deltaY < 0 && progressRef.current >= 0.5) goTo(0)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [progressRef, animatingRef, goTo])
}
