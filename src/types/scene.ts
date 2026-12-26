/** Shared types for the illustrated scene. */

/** The three things you can hover/click in the meadow. */
export type HotspotKey = 'laptop' | 'notebook' | 'phone' | 'tree'

/** Which website section a hotspot (or nav button) opens. */
export type SectionKey = 'work' | 'about' | 'contact'

/** intro = close-up on her face, zoom = camera moving, home = full scene. */
export type Phase = 'intro' | 'zoom' | 'home'

export interface Point {
  x: number
  y: number
}

export interface Viewport {
  width: number
  height: number
  /** Scale that fits the 1920x1080 stage to the screen height. */
  cover: number
}

/** Where the stage is placed on screen right now. */
export interface CameraState {
  tx: number
  ty: number
  /** Total scale = cover * zoom. */
  scale: number
  zoom: number
}

/** Position of an element in the 1344x756 art frame. w is the width; height follows the image. */
export interface FrameBox {
  x: number
  y: number
  w: number
}

export interface Rect {
  x: number
  y: number
  w: number
  h: number
}

export interface HotspotConfig {
  key: HotspotKey
  src: string
  frame: FrameBox
  /** Natural pixel size of the processed image (see public/assets/meta.json). */
  natural: readonly [number, number]
  /** Section it opens on click. The tree has none: it only shows a label. */
  section?: SectionKey
}

export interface CloudConfig {
  src: string
  width: number
  y: number
  /** Drift speed in stage px per second. */
  speed: number
  startX: number
  opacity: number
}

export interface ShadowConfig {
  id: string
  /** x, y, width, height in art-frame coordinates. */
  frame: readonly [number, number, number, number]
}

export interface AlphaMask {
  width: number
  height: number
  data: Uint8ClampedArray
}

export type PointerNorm = { x: number; y: number }
