import { useEffect } from 'react'
import type { MutableRefObject } from 'react'
import { phaseFor } from '../lib/camera'
import { gsap } from '../lib/gsap'
import { useUiStore } from '../store/useUiStore'

/** Tells the UI store when the intro moves between intro / zoom / home. */
export function usePhaseSync(progressRef: MutableRefObject<number>) {
  useEffect(() => {
    const check = () => {
      const next = phaseFor(progressRef.current)
      if (useUiStore.getState().phase !== next) useUiStore.getState().setPhase(next)
    }
    gsap.ticker.add(check)
    return () => gsap.ticker.remove(check)
  }, [progressRef])
}
