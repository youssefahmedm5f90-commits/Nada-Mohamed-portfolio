import {
  CLOSE_UP_FACE_AT,
  DEPTH_OF_FIELD,
  FACE_ANCHOR,
  STAGE,
  THRESHOLDS,
  ZOOM,
} from '../config/scene'
import type { CameraState, Phase, Viewport } from '../types/scene'
import { clamp, smoothstep } from './math'

/** Keep content covering the view; if it is smaller than the view, centre it. */
const fit = (offset: number, view: number, content: number) =>
  content <= view ? (view - content) / 2 : clamp(offset, view - content, 0)

/** Zoom at progress 0. Tall screens get a looser close-up so her face fits. */
export function closeUpZoom(viewport: Viewport): number {
  const aspectVsWide = viewport.width / viewport.height / (16 / 9)
  return ZOOM.close * clamp(Math.sqrt(aspectVsWide), ZOOM.minCloseRatio, 1)
}

/**
 * Camera for a given progress (0 = close-up, 1 = full scene).
 * Zoom changes on a log curve so it feels like constant speed.
 * focus is the stage point that ends up at screen centre in the final shot.
 */
export function computeCamera(progress: number, viewport: Viewport, focus: { x: number; y: number }): CameraState {
  const { width: vw, height: vh, cover } = viewport
  const zoomStart = closeUpZoom(viewport)
  const zoom = Math.exp(
    Math.log(zoomStart) + (Math.log(ZOOM.final) - Math.log(zoomStart)) * progress,
  )
  const scale = cover * zoom
  const finalScale = cover * ZOOM.final

  // Final framing: focus.x / focus.y of the stage at the middle of the screen.
  const finalTx = fit(vw / 2 - finalScale * focus.x, vw, STAGE.width * finalScale)
  const finalTy = fit(vh / 2 - finalScale * focus.y, vh, STAGE.height * finalScale)
  const faceFinalX = finalTx + finalScale * FACE_ANCHOR.x
  const faceFinalY = finalTy + finalScale * FACE_ANCHOR.y

  // The face slides from the close-up spot to its final spot.
  const eased = smoothstep(progress)
  const faceX = vw * CLOSE_UP_FACE_AT.x + (faceFinalX - vw * CLOSE_UP_FACE_AT.x) * eased
  const faceY = vh * CLOSE_UP_FACE_AT.y + (faceFinalY - vh * CLOSE_UP_FACE_AT.y) * eased

  return {
    tx: fit(faceX - scale * FACE_ANCHOR.x, vw, STAGE.width * scale),
    ty: fit(faceY - scale * FACE_ANCHOR.y, vh, STAGE.height * scale),
    scale,
    zoom,
  }
}

/** Background blur in screen pixels: soft at the start, sharp once the camera pulls focus. */
export function backgroundBlur(progress: number, isLite: boolean, reduced: boolean): number {
  if (reduced) return 0
  const max = isLite ? DEPTH_OF_FIELD.liteBlur : DEPTH_OF_FIELD.maxBlur
  const blur = max * (1 - smoothstep(clamp(progress / DEPTH_OF_FIELD.sharpAt, 0, 1)))
  return Math.round(blur * 2) / 2
}

export function phaseFor(progress: number): Phase {
  if (progress >= THRESHOLDS.homeReady) return 'home'
  if (progress <= THRESHOLDS.introEnd) return 'intro'
  return 'zoom'
}
