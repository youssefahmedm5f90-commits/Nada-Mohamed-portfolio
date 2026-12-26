import { useEffect, useRef } from 'react'
import { CHARACTER, HOTSPOTS, HOTSPOT_ORDER, MASK_WIDTH } from '../config/scene'
import { loadAlphaMask } from '../lib/alphaMask'
import type { MaskMap } from '../lib/hitTest'

/** Loads the see-through shape of each object so clicks on empty corners don't count. */
export function useAlphaMasks() {
  const masksRef = useRef<MaskMap>({})

  useEffect(() => {
    let cancelled = false
    HOTSPOT_ORDER.forEach(async (key) => {
      const width = key === 'tree' ? MASK_WIDTH.tree : MASK_WIDTH.default
      const mask = await loadAlphaMask(HOTSPOTS[key].src, width)
      if (!cancelled) masksRef.current[key] = mask
    })
    // Her shape stops the tree behind her from reacting when you hover her.
    loadAlphaMask(CHARACTER.src, MASK_WIDTH.default).then((mask) => {
      if (!cancelled) masksRef.current.character = mask
    })
    return () => {
      cancelled = true
    }
  }, [])

  return masksRef
}
