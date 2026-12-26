export type Shape = 'pill' | 'round' | 'tag'

/** Anything you can pick up and move on a page: a photo, a sticker, a certificate. */
export interface BookItem {
  id: string
  /** Index of the page it is stuck on (0 = first left page). */
  page: number
  kind: 'photo' | 'cutout' | 'sticker' | 'cert'
  src?: string
  alt?: string
  /** Sticker text. */
  label?: string
  sub?: string
  tone?: string
  shape?: Shape
  dashed?: boolean
  frame?: 'polaroid' | 'round' | 'plain'
  caption?: string
  /** Centre of the item, in % of the page. */
  x: number
  y: number
  /** Width, in % of the page width. */
  w: number
  rot: number
  /** If set, clicking (not dragging) opens this card. */
  detail?: string
}

export interface BookDetail {
  kicker?: string
  title: string
  meta: string[]
  text: string
  image?: string
}
