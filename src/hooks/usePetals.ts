import { useEffect } from 'react'
import type { MutableRefObject, RefObject } from 'react'
import { PETALS } from '../config/scene'
import { isLiteDevice, prefersReducedMotion } from '../lib/env'
import { gsap } from '../lib/gsap'
import { clamp } from '../lib/math'
import type { Viewport } from '../types/scene'

interface Petal {
  x: number
  y: number
  size: number
  fall: number
  phase: number
  color: string
}

const makePetals = (count: number): Petal[] =>
  Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    size: 3 + Math.random() * 4,
    fall: 0.02 + Math.random() * 0.05,
    phase: Math.random() * 6,
    color: PETALS.colors[Math.random() < 0.55 ? 0 : 1],
  }))

/** Draws a few petals drifting down over the scene once the camera has pulled back. */
export function usePetals(
  canvasRef: RefObject<HTMLCanvasElement | null>,
  progressRef: MutableRefObject<number>,
  viewport: Viewport,
) {
  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = viewport.width * dpr
    canvas.height = viewport.height * dpr
    const reduced = prefersReducedMotion()
    const petals = makePetals(isLiteDevice() ? PETALS.liteCount : PETALS.count)

    const draw = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      const alpha = clamp(
        (progressRef.current - PETALS.fadeFrom) / (PETALS.fadeTo - PETALS.fadeFrom),
        0,
        1,
      )
      if (alpha <= 0 || reduced) return
      const seconds = gsap.ticker.time
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.globalAlpha = alpha * 0.8
      petals.forEach((p) => {
        const y = ((p.y + seconds * p.fall) % 1.1) - 0.05
        const x = (((p.x + Math.sin(seconds / 1.4 + p.phase) * 0.03 + y * 0.08) % 1) + 1) % 1
        ctx.save()
        ctx.translate(x * viewport.width, y * viewport.height)
        ctx.rotate(Math.sin(seconds / 0.9 + p.phase) * 1.2)
        ctx.fillStyle = p.color
        ctx.beginPath()
        ctx.ellipse(0, 0, p.size, p.size * 0.55, 0, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()
      })
    }

    gsap.ticker.add(draw)
    return () => gsap.ticker.remove(draw)
  }, [canvasRef, progressRef, viewport])
}
