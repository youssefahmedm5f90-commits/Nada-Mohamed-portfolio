import type { AlphaMask } from '../types/scene'

/** Load an image and keep a small copy of its alpha channel, for "is this pixel solid?" checks. */
export async function loadAlphaMask(src: string, maskWidth = 160): Promise<AlphaMask | null> {
  const image = new Image()
  image.src = src
  try {
    await image.decode()
    const height = Math.max(1, Math.round((maskWidth * image.naturalHeight) / image.naturalWidth))
    const canvas = document.createElement('canvas')
    canvas.width = maskWidth
    canvas.height = height
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    if (!ctx) return null
    ctx.drawImage(image, 0, 0, maskWidth, height)
    return { width: maskWidth, height, data: ctx.getImageData(0, 0, maskWidth, height).data }
  } catch {
    return null
  }
}

/** u, v in 0..1 across the image. */
export function isSolidAt(mask: AlphaMask, u: number, v: number, minAlpha = 40): boolean {
  const x = Math.min(mask.width - 1, Math.max(0, Math.floor(u * mask.width)))
  const y = Math.min(mask.height - 1, Math.max(0, Math.floor(v * mask.height)))
  return mask.data[(y * mask.width + x) * 4 + 3] > minAlpha
}
