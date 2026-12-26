import { PHONE_SCREEN } from '../config/scene'
import { rectToQuadMatrix3d } from './homography'

type Quad = Parameters<typeof rectToQuadMatrix3d>[2]

/**
 * CSS transform that pins the phone-app UI onto the painted phone screen.
 * The UI lives in a box the size of the phone image (natural pixels) with transform-origin 0 0.
 */
export function phoneScreenTransform(): string {
  const { quad, cropOrigin, upscale, inset, ui } = PHONE_SCREEN
  const cx = quad.reduce((sum, p) => sum + p[0], 0) / 4
  const cy = quad.reduce((sum, p) => sum + p[1], 0) / 4
  const inImagePixels = quad.map(([x, y]) => [
    (cx + (x - cx) * inset - cropOrigin[0]) * upscale,
    (cy + (y - cy) * inset - cropOrigin[1]) * upscale,
  ]) as unknown as Quad
  return rectToQuadMatrix3d(ui.width, ui.height, inImagePixels)
}
