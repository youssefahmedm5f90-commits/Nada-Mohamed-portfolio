import { FRAME_TO_STAGE } from '../config/scene'
import type { CameraState, FrameBox, HotspotConfig, Point, Rect } from '../types/scene'

/** Art-frame (1344x756) number -> stage pixels. */
export const toStage = (frameValue: number) => frameValue * FRAME_TO_STAGE

/** Rectangle of an image in stage pixels, keeping the image aspect ratio. */
export function stageRect(frame: FrameBox, natural: readonly [number, number]): Rect {
  const w = toStage(frame.w)
  return { x: toStage(frame.x), y: toStage(frame.y), w, h: (w * natural[1]) / natural[0] }
}

export const hotspotRect = (config: HotspotConfig) => stageRect(config.frame, config.natural)

/** Screen point -> stage point under the current camera. */
export function screenToStage(point: Point, camera: CameraState): Point {
  return { x: (point.x - camera.tx) / camera.scale, y: (point.y - camera.ty) / camera.scale }
}

/** Stage point -> screen point under the current camera. */
export function stageToScreen(point: Point, camera: CameraState): Point {
  return { x: point.x * camera.scale + camera.tx, y: point.y * camera.scale + camera.ty }
}
