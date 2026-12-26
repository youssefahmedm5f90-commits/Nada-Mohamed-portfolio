import { useRef } from 'react'
import type { MutableRefObject } from 'react'
import { usePetals } from '../../hooks/usePetals'
import type { Viewport } from '../../types/scene'

interface Props {
  progressRef: MutableRefObject<number>
  viewport: Viewport
}

/** Falling petals canvas. */
export function Petals({ progressRef, viewport }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  usePetals(canvasRef, progressRef, viewport)
  return <canvas ref={canvasRef} className="petal-canvas" />
}
