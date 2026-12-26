import { useEffect, useRef } from 'react'
import { PRELOAD_URLS } from '../config/scene'
import { prefersReducedMotion } from '../lib/env'
import { useUiStore } from '../store/useUiStore'
import type { CameraState, HotspotKey } from '../types/scene'
import { useAlphaMasks } from './useAlphaMasks'
import { useFocus } from './useFocus'
import { useHotspots } from './useHotspots'
import { useIdleGlow } from './useIdleGlow'
import { useImagePreload } from './useImagePreload'
import { useKeyFlick } from './useKeyFlick'
import { useOpenSection } from './useOpenSection'
import { usePhaseSync } from './usePhaseSync'
import { usePointerParallax } from './usePointerParallax'
import { useSceneProgress } from './useSceneProgress'
import { useSceneRefs } from './useSceneRefs'
import { useSceneRenderer } from './useSceneRenderer'
import { useTouchNavigation } from './useTouchNavigation'
import { useViewport } from './useViewport'
import { useWheelFlick } from './useWheelFlick'

export type HotspotVisual = 'idle' | 'hot' | 'glow'

/**
 * Wires every Home hook together and hands the view only what it needs to draw.
 * Nothing is computed here: each job lives in its own hook.
 */
export function useHomeScene() {
  const viewport = useViewport()
  const refs = useSceneRefs()
  const progress = useSceneProgress()
  const cameraRef = useRef<CameraState>({ tx: 0, ty: 0, scale: 1, zoom: 1 })
  const pointerRef = usePointerParallax()
  const focusRef = useFocus(viewport)
  const masksRef = useAlphaMasks()
  const openSection = useOpenSection()
  const phase = useUiStore((state) => state.phase)
  const preload = useImagePreload(PRELOAD_URLS)

  useSceneRenderer({
    refs,
    viewport,
    progressRef: progress.progressRef,
    cameraRef,
    pointerRef,
    focusRef,
  })
  usePhaseSync(progress.progressRef)
  useWheelFlick(progress)
  useKeyFlick(progress)
  useTouchNavigation({ progress, viewport, focusRef })

  const { hovered, tooltip } = useHotspots({
    cameraRef,
    progressRef: progress.progressRef,
    masksRef,
    onSelect: openSection,
  })
  const glowing = useIdleGlow(phase === 'home', hovered !== null)

  const { unlock, setProgress } = progress
  useEffect(() => {
    if (!preload.ready) return
    unlock()
    if (prefersReducedMotion()) setProgress(1)
  }, [preload.ready, unlock, setProgress])

  const visualFor = (key: HotspotKey): HotspotVisual =>
    hovered === key ? 'hot' : glowing === key ? 'glow' : 'idle'

  return {
    viewport,
    refs,
    phase,
    preload,
    tooltip,
    visualFor,
    progressRef: progress.progressRef,
    zoomOut: () => progress.goTo(1),
    openSection,
  }
}
