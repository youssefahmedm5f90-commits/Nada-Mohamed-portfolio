import { useEffect } from 'react'
import type { MutableRefObject } from 'react'
import { PARALLAX } from '../config/scene'
import { backgroundBlur, computeCamera } from '../lib/camera'
import { isLiteDevice, prefersReducedMotion } from '../lib/env'
import { gsap } from '../lib/gsap'
import type { CameraState, Point, PointerNorm, Viewport } from '../types/scene'
import type { SceneRefs } from './useSceneRefs'

interface Params {
  refs: SceneRefs
  viewport: Viewport
  progressRef: MutableRefObject<number>
  cameraRef: MutableRefObject<CameraState>
  pointerRef: MutableRefObject<PointerNorm>
  focusRef: MutableRefObject<Point>
}

/**
 * Every frame: work out the camera from progress and write it straight to the DOM.
 * Also applies depth-of-field blur, mouse parallax and the vignette/glow fade.
 * It only draws; it never decides anything.
 */
export function useSceneRenderer({
  refs,
  viewport,
  progressRef,
  cameraRef,
  pointerRef,
  focusRef,
}: Params) {
  useEffect(() => {
    const lite = isLiteDevice()
    const reduced = prefersReducedMotion()
    const smooth = { x: 0, y: 0 }
    let lastBlur = -1

    const render = () => {
      const progress = progressRef.current
      smooth.x += (pointerRef.current.x - smooth.x) * PARALLAX.follow
      smooth.y += (pointerRef.current.y - smooth.y) * PARALLAX.follow
      // Stop creeping once we're essentially there, so nothing shimmers at rest.
      if (Math.abs(pointerRef.current.x - smooth.x) < 0.0005) smooth.x = pointerRef.current.x
      if (Math.abs(pointerRef.current.y - smooth.y) < 0.0005) smooth.y = pointerRef.current.y

      const camera = computeCamera(progress, viewport, focusRef.current)
      cameraRef.current = camera
      const { stage, blur, sky, background, foreground, warmGlow, vignette } = refs

      if (stage.current) {
        stage.current.style.transform = `translate(${camera.tx.toFixed(2)}px, ${camera.ty.toFixed(2)}px) scale(${camera.scale.toFixed(4)})`
      }

      const blurPx = backgroundBlur(progress, lite, reduced)
      if (blurPx !== lastBlur && blur.current) {
        lastBlur = blurPx
        // Blur is applied before the stage scale, so divide to get the same blur on screen.
        blur.current.style.filter = blurPx > 0 ? `blur(${(blurPx / camera.scale).toFixed(3)}px)` : 'none'
      }

      // Parallax is damped while zoomed in so it never fights the zoom.
      const damp = 1 / Math.max(1, camera.zoom * 0.6)
      if (sky.current) {
        sky.current.style.transform = `translate3d(${(smooth.x * PARALLAX.sky.x * damp).toFixed(2)}px, ${(smooth.y * PARALLAX.sky.y * damp).toFixed(2)}px, 0)`
      }
      const sceneShift = `translate3d(${(smooth.x * PARALLAX.scene.x * damp).toFixed(2)}px, ${(smooth.y * PARALLAX.scene.y * damp).toFixed(2)}px, 0)`
      // Background and foreground share one shift so the flowers stay aligned with the hill.
      if (background.current) background.current.style.transform = sceneShift
      if (foreground.current) foreground.current.style.transform = sceneShift

      if (vignette.current) vignette.current.style.opacity = (0.95 - 0.6 * progress).toFixed(3)
      if (warmGlow.current) warmGlow.current.style.opacity = (1 - progress).toFixed(3)
    }

    gsap.ticker.add(render)
    render()
    return () => gsap.ticker.remove(render)
  }, [refs, viewport, progressRef, cameraRef, pointerRef, focusRef])
}
