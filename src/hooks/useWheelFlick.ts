import { useEffect } from 'react'
import { Observer } from '../lib/gsap'
import { homeIsInteractive } from '../store/useUiStore'
import type { SceneProgress } from './useSceneProgress'

/**
 * Mouse wheel / trackpad: one flick plays the whole zoom.
 * Scroll down at the close-up zooms out. Scroll up at the full scene zooms back in.
 */
export function useWheelFlick({ progressRef, animatingRef, goTo }: SceneProgress) {
  useEffect(() => {
    const observer = Observer.create({
      target: window,
      type: 'wheel',
      tolerance: 6,
      preventDefault: true,
      // Pages with their own scrolling (Contact) keep the native wheel.
      ignore: '.ct-scroll',
      onDown: () => {
        if (!homeIsInteractive()) return
        if (!animatingRef.current && progressRef.current < 0.5) goTo(1)
      },
      onUp: () => {
        if (!homeIsInteractive()) return
        if (!animatingRef.current && progressRef.current >= 0.5) goTo(0)
      },
    })
    return () => observer.kill()
  }, [progressRef, animatingRef, goTo])
}
