import { useEffect, useLayoutEffect, useState } from 'react'
import { LAPTOP_COPY, LAPTOP_SCENE as L } from '../../config/laptopScene'
import { useCloseupInput } from '../../hooks/useCloseupInput'
import { useViewport } from '../../hooks/useViewport'
import { prefersReducedMotion } from '../../lib/env'
import { gsap } from '../../lib/gsap'
import { restingCamera, screenCamera } from '../../lib/laptopCamera'
import { getLayer, layerRef } from '../../lib/viewLayers'
import { useUiStore } from '../../store/useUiStore'
import { PaperGrain } from '../scene/Overlays'
import { ScreenPreview } from './ScreenPreview'

const isTouch = () => window.matchMedia('(hover: none)').matches
const clip = `polygon(${L.hit.map(([x, y]) => `${x}px ${y}px`).join(',')})`

/** The close-up: the laptop lying in the grass. Hover it and the screen wakes up. Click or scroll to go inside. */
export function LaptopScene() {
  const view = useUiStore((state) => state.view)
  const pending = useUiStore((state) => state.pending)
  const navigate = useUiStore((state) => state.navigate)
  const viewport = useViewport()
  const [hover, setHover] = useState(false)
  const resting = view === 'laptop' && !pending
  const touch = isTouch()

  useCloseupInput(resting, 'projects')

  // Keep the camera right when the window is resized (and on first paint).
  useLayoutEffect(() => {
    if (pending) return
    const stage = getLayer('laptopStage')
    if (!stage) return
    const { width, height } = viewport
    gsap.set(stage, { ...(view === 'projects' ? screenCamera(width, height) : restingCamera(width, height)), transformOrigin: '0 0' })
  }, [viewport, view, pending])

  // The screen wakes up while hovered (always on for touch screens).
  const awake = resting && (hover || touch)
  useEffect(() => {
    const preview = getLayer('laptopPreview')
    if (!preview || !resting) return
    const k = prefersReducedMotion() ? 0.01 : 1
    gsap.to(preview, { opacity: awake ? 1 : 0, filter: `blur(${awake ? 2.4 : 0}px)`, duration: 0.6 * k, overwrite: 'auto' })
  }, [awake, resting])

  useEffect(() => {
    if (!resting) setHover(false)
  }, [resting])

  return (
    <div ref={layerRef('laptop')} className="laptop-layer" aria-hidden={view === 'home'}>
      <div ref={layerRef('laptopCamera')} className="laptop-camera">
        <img className="laptop-backdrop" src={L.src} alt="" aria-hidden />
        <div ref={layerRef('laptopStage')} className="laptop-stage" style={{ width: L.width, height: L.height }}>
          <img src={L.src} alt="A laptop lying in a field of flowers" width={L.width} height={L.height} draggable={false} />
          <ScreenPreview />
          <button
            type="button"
            className="laptop-hit"
            style={{ clipPath: clip }}
            aria-label="Open my projects"
            onPointerEnter={(event) => event.pointerType !== 'touch' && setHover(true)}
            onPointerLeave={() => setHover(false)}
            onClick={() => navigate('projects')}
          />
        </div>
      </div>
      <PaperGrain />
      <button type="button" className="view-back" data-show={resting} onClick={() => navigate('home')}>
        {LAPTOP_COPY.back}
      </button>
      <p className="laptop-hint" data-show={awake} role="status">
        {touch ? LAPTOP_COPY.hintTouch : LAPTOP_COPY.hint}
        <i aria-hidden>↓</i>
      </p>
    </div>
  )
}
