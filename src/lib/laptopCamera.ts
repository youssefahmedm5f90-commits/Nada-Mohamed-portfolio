import { LAPTOP_SCENE as L } from '../config/laptopScene'
import { clamp } from './math'

export interface Cam {
  x: number
  y: number
  scale: number
}

/** What a close-up picture needs to be framed: its size, what to keep centred, and how wide the object is. */
export interface CloseupConfig {
  width: number
  height: number
  focus: { x: number; y: number }
  objectWidth: number
}

/** Resting view of a close-up picture: fills the screen, or fits the object on narrow screens. */
export function restingCamera(width: number, height: number, cfg: CloseupConfig = L): Cam {
  const cover = Math.max(width / cfg.width, height / cfg.height)
  const scale = Math.min(cover, (width * 0.96) / cfg.objectWidth)
  const fill = (view: number, size: number, focus: number) =>
    size * scale <= view ? (view - size * scale) / 2 : clamp(view / 2 - focus * scale, view - size * scale, 0)
  return { scale, x: fill(width, cfg.width, cfg.focus.x), y: fill(height, cfg.height, cfg.focus.y) }
}

/** Zoomed view where a screen (the laptop's by default) fills the whole window. */
export function screenCamera(width: number, height: number, screen: { x: number; y: number; w: number; h: number } = L.screen): Cam {
  const { x, y, w, h } = screen
  const scale = Math.max(width / w, height / h)
  return { scale, x: width / 2 - (x + w / 2) * scale, y: height / 2 - (y + h / 2) * scale }
}
