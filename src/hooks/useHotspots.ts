import { useCallback, useEffect, useState } from 'react'
import type { MutableRefObject } from 'react'
import { HOTSPOTS, THRESHOLDS } from '../config/scene'
import { hitTestHotspots } from '../lib/hitTest'
import type { MaskMap } from '../lib/hitTest'
import { hotspotRect, screenToStage, stageToScreen } from '../lib/layout'
import { homeIsInteractive } from '../store/useUiStore'
import type { CameraState, HotspotKey, Point, SectionKey } from '../types/scene'

export interface TooltipAnchor {
  key: HotspotKey
  /** Screen position of the top-centre of the object. */
  x: number
  y: number
}

interface Params {
  cameraRef: MutableRefObject<CameraState>
  progressRef: MutableRefObject<number>
  masksRef: MutableRefObject<MaskMap>
  onSelect: (section: SectionKey) => void
}

/**
 * Finds which object the pointer is over (using the camera + see-through masks),
 * tells which one is hovered, where its label goes, and reports clicks/taps.
 */
export function useHotspots({ cameraRef, progressRef, masksRef, onSelect }: Params) {
  const [hovered, setHovered] = useState<HotspotKey | null>(null)
  const [tooltip, setTooltip] = useState<TooltipAnchor | null>(null)

  const hitAt = useCallback(
    (screen: Point) =>
      hitTestHotspots(screenToStage(screen, cameraRef.current), masksRef.current),
    [cameraRef, masksRef],
  )

  const hover = useCallback(
    (key: HotspotKey | null, pointer?: Point) => {
      setHovered(key)
      if (!key) return setTooltip(null)
      if (key === 'tree' && pointer) {
        // The tree is huge, so its label follows the pointer.
        return setTooltip({ key, x: pointer.x, y: pointer.y - 18 })
      }
      const rect = hotspotRect(HOTSPOTS[key])
      const top = stageToScreen({ x: rect.x + rect.w / 2, y: rect.y }, cameraRef.current)
      setTooltip({ key, x: top.x, y: top.y - 6 })
    },
    [cameraRef],
  )

  useEffect(() => {
    const active = () => progressRef.current >= THRESHOLDS.hotspotsActive && homeIsInteractive()
    let down: Point | null = null
    let current: HotspotKey | null = null

    const onMove = (event: PointerEvent) => {
      if (event.pointerType === 'touch') return
      const pointer = { x: event.clientX, y: event.clientY }
      const key = active() ? hitAt(pointer) : null
      if (!key && !current) return
      // Only update when something changed (the tree label also follows the pointer).
      if (key === current && key !== 'tree') return
      current = key
      hover(key, pointer)
    }
    const onDown = (event: PointerEvent) => {
      down = { x: event.clientX, y: event.clientY }
    }
    const onUp = (event: PointerEvent) => {
      const start = down
      down = null
      if (!start || !active()) return
      if (Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) return
      if ((event.target as Element).closest?.('button')) return
      const key = hitAt({ x: event.clientX, y: event.clientY })
      if (event.pointerType === 'touch') hover(key, { x: event.clientX, y: event.clientY })
      const section = key ? HOTSPOTS[key].section : undefined
      if (section) {
        current = null
        onSelect(section)
        if (section === 'work') hover(null)
      }
    }

    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
    }
  }, [hitAt, hover, progressRef, onSelect])

  return { hovered, tooltip }
}
