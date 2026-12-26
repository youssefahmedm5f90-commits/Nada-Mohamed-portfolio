import { useEffect } from 'react'
import type { MutableRefObject } from 'react'
import { STAGE, ZOOM } from '../config/scene'
import { clamp } from '../lib/math'
import { homeIsInteractive } from '../store/useUiStore'
import type { Point, Viewport } from '../types/scene'
import type { SceneProgress } from './useSceneProgress'

type Mode = 'scrub' | 'pan' | null

interface Params {
  progress: SceneProgress
  viewport: Viewport
  focusRef: MutableRefObject<Point>
}

/**
 * Touch screens.
 * Vertical swipe: the zoom follows your finger, and snaps to the nearest end when you let go.
 * Horizontal drag on the full scene: look around (matters on tall phone screens).
 */
export function useTouchNavigation({ progress, viewport, focusRef }: Params) {
  const { progressRef, setProgress, goTo } = progress

  useEffect(() => {
    let start: { x: number; y: number; lastX: number; from: number; mode: Mode; moved: number } | null =
      null

    const onStart = (event: TouchEvent) => {
      if (!homeIsInteractive()) return
      if ((event.target as Element).closest?.('button')) return
      const touch = event.touches[0]
      start = {
        x: touch.clientX,
        y: touch.clientY,
        lastX: touch.clientX,
        from: progressRef.current,
        mode: null,
        moved: 0,
      }
    }

    const onMove = (event: TouchEvent) => {
      if (!start) return
      const touch = event.touches[0]
      const dx = touch.clientX - start.x
      const dy = touch.clientY - start.y
      start.moved = Math.max(start.moved, Math.abs(dx), Math.abs(dy))
      if (!start.mode && start.moved > 8) {
        start.mode = start.from > 0.99 && Math.abs(dx) > Math.abs(dy) ? 'pan' : 'scrub'
      }
      if (start.mode === 'scrub') {
        setProgress(start.from - dy / (viewport.height * 0.85))
      } else if (start.mode === 'pan') {
        const dragged = touch.clientX - start.lastX
        focusRef.current = {
          ...focusRef.current,
          x: clamp(focusRef.current.x - dragged / (viewport.cover * ZOOM.final), 0, STAGE.width),
        }
        start.lastX = touch.clientX
      }
      event.preventDefault()
    }

    const onEnd = () => {
      if (start?.mode === 'scrub') goTo(progressRef.current > 0.5 ? 1 : 0, 1.8)
      start = null
    }

    window.addEventListener('touchstart', onStart, { passive: true })
    window.addEventListener('touchmove', onMove, { passive: false })
    window.addEventListener('touchend', onEnd)
    return () => {
      window.removeEventListener('touchstart', onStart)
      window.removeEventListener('touchmove', onMove)
      window.removeEventListener('touchend', onEnd)
    }
  }, [progressRef, setProgress, goTo, viewport.height, viewport.cover, focusRef])
}
