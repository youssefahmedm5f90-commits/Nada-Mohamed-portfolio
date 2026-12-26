import { useEffect, useRef } from 'react'
import { DEFAULT_FOCUS, PORTRAIT_FOCUS } from '../config/scene'
import type { Point, Viewport } from '../types/scene'

/**
 * Which stage point sits at screen centre in the final shot.
 * Normal screens: a bit below the middle. Tall phone screens: near her, and the user can drag sideways.
 */
export function useFocus(viewport: Viewport) {
  const focusRef = useRef<Point>({ ...DEFAULT_FOCUS })
  useEffect(() => {
    const isTall = viewport.width / viewport.height < 0.9
    focusRef.current = isTall ? { ...PORTRAIT_FOCUS } : { ...DEFAULT_FOCUS }
  }, [viewport.width, viewport.height])
  return focusRef
}
