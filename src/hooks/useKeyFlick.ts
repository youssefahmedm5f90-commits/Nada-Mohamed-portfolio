import { useEffect } from 'react'
import { homeIsInteractive } from '../store/useUiStore'
import type { SceneProgress } from './useSceneProgress'

/** Keyboard version of the flick: Down/Space/PageDown zoom out, Up/PageUp/Home zoom in. */
export function useKeyFlick({ progressRef, animatingRef, goTo }: SceneProgress) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (animatingRef.current || !homeIsInteractive()) return
      const forward = ['ArrowDown', ' ', 'PageDown'].includes(event.key)
      const back = ['ArrowUp', 'PageUp', 'Home'].includes(event.key)
      if (forward && progressRef.current < 0.5) {
        event.preventDefault()
        goTo(1)
      } else if (back && progressRef.current >= 0.5) {
        event.preventDefault()
        goTo(0)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [progressRef, animatingRef, goTo])
}
