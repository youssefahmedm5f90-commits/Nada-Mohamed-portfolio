import { useEffect, useState } from 'react'
import { STAGE } from '../config/scene'
import type { Viewport } from '../types/scene'

const read = (): Viewport => {
  const width = window.innerWidth
  const height = window.innerHeight
  // Fit by height, but never smaller than 90% of the width-cover, so wide screens
  // only get a thin extension at the sides (and lose a little of the top/bottom).
  return { width, height, cover: Math.max(height / STAGE.height, 0.9 * (width / STAGE.width)) }
}

/** Screen size plus the stage scale. Updates on resize. */
export function useViewport(): Viewport {
  const [viewport, setViewport] = useState<Viewport>(read)
  useEffect(() => {
    const onResize = () => setViewport(read())
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return viewport
}
