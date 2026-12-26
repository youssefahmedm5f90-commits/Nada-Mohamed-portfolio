import type { CloudConfig, HotspotConfig, HotspotKey, ShadowConfig, FrameBox } from '../types/scene'

/** The stage is a fixed 1920x1080 canvas of layers. The camera moves/zooms it. */
export const STAGE = { width: 1920, height: 1080 } as const

/** The original art was generated at 1344x756. Placement numbers below use this frame. */
export const FRAME = { width: 1344, height: 756 } as const
export const FRAME_TO_STAGE = STAGE.width / FRAME.width

/** Where her face is, in stage pixels. The close-up zooms into this point. */
export const FACE_ANCHOR = { x: 680, y: 455 } as const

export const ZOOM = {
  /** Zoom at the very start (close-up on her face). */
  close: 4.6,
  /** Zoom at the end. Slightly above 1 so parallax never reveals the stage edge. */
  final: 1.05,
  /** Close-up never gets less than this fraction of `close` (used on tall phone screens). */
  minCloseRatio: 0.5,
} as const

/** Where on screen the face sits during the close-up (fraction of viewport). */
export const CLOSE_UP_FACE_AT = { x: 0.5, y: 0.46 } as const

export const DEPTH_OF_FIELD = {
  maxBlur: 10,
  liteBlur: 6,
  /** Progress where the background is fully sharp again. */
  sharpAt: 0.55,
} as const

/** Progress thresholds. */
export const THRESHOLDS = {
  /** UI (header + CTA) appears above this. */
  homeReady: 0.74,
  /** Hotspots become clickable above this. */
  hotspotsActive: 0.92,
  /** Close-up phase ends above this. */
  introEnd: 0.02,
} as const

export const TWEEN = {
  seconds: 2.9,
  minFraction: 0.35,
  ease: 'power3.inOut',
} as const

/** Stage point kept at screen centre on tall screens, where the scene is wider than the viewport. */
export const PORTRAIT_FOCUS = { x: 820, y: 700 } as const

/** Stage point at screen centre in the final shot on normal screens (a bit low, so the objects stay in view). */
export const DEFAULT_FOCUS = { x: 960, y: 600 } as const

export const PARALLAX = {
  /** Stage px of movement at the screen edge. */
  sky: { x: 0, y: 0 },
  scene: { x: 0, y: 0 },
  /** Smoothing 0..1 per frame (lower = softer). */
  follow: 0.05,
} as const

export const ASSETS = {
  earth: '/assets/earth.webp',
  tree: '/assets/tree.webp',
  character: '/assets/char.webp',
  phoneOff: '/assets/phone.webp',
  phoneOn: '/assets/phone_on.webp',
  grain: '/assets/grain.png',
} as const

export const CHARACTER = {
  src: ASSETS.character,
  alt: 'Illustration of the engineer sitting in the meadow by the mango tree',
  frame: { x: 312, y: 272, w: 336 } satisfies FrameBox,
  /** Natural pixel size of char.webp (used for her see-through mask). */
  natural: [1792, 2232] as const,
} as const

/** Laptop, notebook and phone. Order matters for hit testing priority (phone first). */
export const HOTSPOTS: Record<HotspotKey, HotspotConfig> = {
  laptop: {
    key: 'laptop',
    src: '/assets/laptop.webp',
    frame: { x: 625, y: 542, w: 193 },
    natural: [1686, 1226],
    section: 'work',
  },
  notebook: {
    key: 'notebook',
    src: '/assets/notebook.webp',
    frame: { x: 900, y: 520, w: 140 },
    natural: [1680, 1074],
    section: 'about',
  },
  phone: {
    key: 'phone',
    src: ASSETS.phoneOff,
    frame: { x: 850, y: 628, w: 102 },
    natural: [1470, 1086],
    section: 'contact',
  },
  /** The mango tree: no section, just a glow and a label. */
  tree: {
    key: 'tree',
    src: ASSETS.tree,
    frame: { x: 0, y: 0, w: FRAME.width },
    natural: [4032, 2268],
  },
}

/** Hit test order, front to back. */
export const HOTSPOT_ORDER: readonly HotspotKey[] = ['phone', 'notebook', 'laptop', 'tree']

/** Resolution of the see-through masks (px wide). The tree is big, so it gets more. */
export const MASK_WIDTH = { default: 160, tree: 480 } as const

/**
 * The art is 16:9 but screens can be wider. The background layers are mirrored at both sides
 * (x offsets, stage px) so wide screens see more meadow instead of a crop.
 */
export const EDGE_MIRRORS = [-STAGE.width + 3, STAGE.width - 3] as const

/** Soft shadows under the character and objects. */
export const SHADOWS: readonly ShadowConfig[] = [
  { id: 'character', frame: [312, 668, 340, 34] },
  { id: 'laptop', frame: [625, 672, 200, 24] },
  { id: 'notebook', frame: [898, 606, 150, 18] },
  { id: 'phone', frame: [848, 694, 110, 16] },
]

/** Only the bottom of the flowers image is drawn in front of everything (depth). */
export const FOREGROUND_MASK = 'linear-gradient(to bottom, transparent 91.5%, #000 95.5%)'

export const CLOUDS: readonly CloudConfig[] = [
  { src: '/assets/cloud1.webp', width: 470, y: 70, speed: 7, startX: 1180, opacity: 0.95 },
  { src: '/assets/cloud2.webp', width: 360, y: 210, speed: 11, startX: 1500, opacity: 0.92 },
  { src: '/assets/cloud3.webp', width: 430, y: 330, speed: 5, startX: 880, opacity: 0.85 },
  { src: '/assets/cloud2.webp', width: 250, y: 30, speed: 14, startX: 420, opacity: 0.8 },
  { src: '/assets/cloud1.webp', width: 300, y: 250, speed: 9, startX: 1700, opacity: 0.88 },
]

/** Clouds wrap around this much wider than the stage so they re-enter off-screen. */
export const CLOUD_WRAP_MARGIN = 600

/**
 * Where the phone screen is inside phone_on.webp, from tools/process.py (meta.json).
 * Corners in source pixels: top-left, top-right, bottom-right, bottom-left.
 */
export const PHONE_SCREEN = {
  quad: [
    [636.9, 230.8],
    [798.3, 406.1],
    [394.8, 777.5],
    [233.4, 602.2],
  ],
  /** Top-left of the crop in the source image, and the upscale used by process.py. */
  cropOrigin: [149, 266],
  upscale: 2,
  /** Shrink the quad a little so the UI never pokes past the bezel. */
  inset: 0.965,
  ui: { width: 300, height: 640 },
} as const

export const PETALS = {
  count: 32,
  liteCount: 14,
  colors: ['#7d1c30', '#fff6ec'],
  /** Progress where petals start/finish fading in. */
  fadeFrom: 0.55,
  fadeTo: 0.9,
} as const

export const IDLE_GLOW = { everyMs: 2600, forMs: 1500 } as const

export const TOAST_MS = 2400

/** Every image the Home needs before it can start. */
export const PRELOAD_URLS: readonly string[] = [
  ASSETS.earth,
  ASSETS.tree,
  ASSETS.character,
  ASSETS.phoneOff,
  ASSETS.phoneOn,
  HOTSPOTS.laptop.src,
  HOTSPOTS.notebook.src,
  ...Array.from(new Set(CLOUDS.map((c) => c.src))),
]
