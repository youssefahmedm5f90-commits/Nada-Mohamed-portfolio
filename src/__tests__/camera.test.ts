import { describe, expect, it } from 'vitest'
import { LAPTOP_SCENE } from '../config/laptopScene'
import { NOTEBOOK_SCENE } from '../config/notebookScene'
import { restingCamera, screenCamera } from '../lib/laptopCamera'

const SIZES: [number, number][] = [[320, 568], [360, 640], [390, 844], [412, 915], [844, 390], [768, 1024], [1024, 768], [1440, 900], [1920, 1080], [2560, 1440], [3440, 1440]]

describe.each([['laptop', LAPTOP_SCENE], ['notebook', NOTEBOOK_SCENE]] as const)('%s close-up camera', (_name, cfg) => {
  it.each(SIZES)('is finite and never shows empty space at %ix%i', (w, h) => {
    const cam = restingCamera(w, h, cfg)
    expect(Number.isFinite(cam.scale) && Number.isFinite(cam.x) && Number.isFinite(cam.y)).toBe(true)
    expect(cam.scale).toBeGreaterThan(0)
    const drawnW = cfg.width * cam.scale
    const drawnH = cfg.height * cam.scale
    // either the picture covers that axis, or it is centred (the blurred backdrop fills the rest)
    if (drawnW >= w) expect(cam.x).toBeLessThanOrEqual(0.001)
    if (drawnH >= h) expect(cam.y).toBeLessThanOrEqual(0.001)
  })
  it.each(SIZES)('keeps the whole object on screen at %ix%i', (w, h) => {
    const cam = restingCamera(w, h, cfg)
    expect(cfg.objectWidth * cam.scale).toBeLessThanOrEqual(Math.max(w * 0.96, cfg.objectWidth * Math.max(w / cfg.width, h / cfg.height)) + 1)
  })
})

describe('screenCamera', () => {
  it.each(SIZES)('fills the window with the laptop screen at %ix%i', (w, h) => {
    const cam = screenCamera(w, h)
    const { w: sw, h: sh } = LAPTOP_SCENE.screen
    expect(sw * cam.scale).toBeGreaterThanOrEqual(w - 0.5)
    expect(sh * cam.scale).toBeGreaterThanOrEqual(h - 0.5)
  })
})
