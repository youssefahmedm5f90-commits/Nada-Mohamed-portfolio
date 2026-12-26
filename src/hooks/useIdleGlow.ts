import { useEffect, useState } from 'react'
import { IDLE_GLOW } from '../config/scene'
import type { HotspotKey } from '../types/scene'

const ORDER: readonly HotspotKey[] = ['laptop', 'notebook', 'phone']

/** Hints at what's clickable: the objects take turns glowing while nothing is hovered. */
export function useIdleGlow(enabled: boolean, paused: boolean): HotspotKey | null {
  const [glowing, setGlowing] = useState<HotspotKey | null>(null)

  useEffect(() => {
    if (!enabled || paused) {
      setGlowing(null)
      return
    }
    let index = 0
    let offTimer: number | undefined
    const next = () => {
      setGlowing(ORDER[index++ % ORDER.length])
      offTimer = window.setTimeout(() => setGlowing(null), IDLE_GLOW.forMs)
    }
    const interval = window.setInterval(next, IDLE_GLOW.everyMs)
    return () => {
      window.clearInterval(interval)
      window.clearTimeout(offTimer)
      setGlowing(null)
    }
  }, [enabled, paused])

  return glowing
}
