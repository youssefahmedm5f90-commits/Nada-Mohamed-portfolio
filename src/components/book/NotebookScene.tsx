import { useEffect, useLayoutEffect, useState } from 'react'
import { NOTEBOOK_COPY, NOTEBOOK_SCENE as N } from '../../config/notebookScene'
import { useCloseupInput } from '../../hooks/useCloseupInput'
import { useViewport } from '../../hooks/useViewport'
import { gsap } from '../../lib/gsap'
import { restingCamera } from '../../lib/laptopCamera'
import { getLayer, layerRef } from '../../lib/viewLayers'
import { useUiStore } from '../../store/useUiStore'
import { PaperGrain } from '../scene/Overlays'

const isTouch = () => window.matchMedia('(hover: none)').matches
const points = N.hit.map(([x, y]) => `${x},${y}`).join(' ')
const clip = `polygon(${N.hit.map(([x, y]) => `${x}px ${y}px`).join(',')})`

/** The notebook lying in the grass. Hover for a glow and a hint. Click or scroll and it rises toward you. */
export function NotebookScene() {
  const view = useUiStore((state) => state.view)
  const pending = useUiStore((state) => state.pending)
  const navigate = useUiStore((state) => state.navigate)
  const viewport = useViewport()
  const [hover, setHover] = useState(false)
  const resting = view === 'notebook' && !pending
  const touch = isTouch()

  useCloseupInput(resting, 'book')

  useLayoutEffect(() => {
    if (pending) return
    const stage = getLayer('notebookStage')
    if (stage) gsap.set(stage, { ...restingCamera(viewport.width, viewport.height, N), transformOrigin: '0 0' })
  }, [viewport, pending, view])

  useEffect(() => {
    if (!resting) setHover(false)
  }, [resting])

  const awake = resting && (hover || touch)

  return (
    <div ref={layerRef('notebook')} className="laptop-layer" aria-hidden={view === 'home'}>
      <div ref={layerRef('notebookCamera')} className="laptop-camera">
        <img className="laptop-backdrop" src={N.src} alt="" aria-hidden />
        <div ref={layerRef('notebookStage')} className="laptop-stage" style={{ width: N.width, height: N.height }}>
          <img src={N.src} alt="A notebook lying open in a field of flowers" width={N.width} height={N.height} draggable={false} />
          <svg className="nb-halo" data-on={awake} viewBox={`0 0 ${N.width} ${N.height}`} aria-hidden>
            <defs>
              <filter id="nb-blur" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="26" />
              </filter>
            </defs>
            <polygon points={points} fill="rgba(255,236,170,0.55)" filter="url(#nb-blur)" />
          </svg>
          <button
            type="button"
            className="laptop-hit"
            style={{ clipPath: clip }}
            aria-label="Open my notebook"
            onPointerEnter={(event) => event.pointerType !== 'touch' && setHover(true)}
            onPointerLeave={() => setHover(false)}
            onClick={() => navigate('book')}
          />
        </div>
      </div>
      <PaperGrain />
      <button type="button" className="view-back" data-show={resting} onClick={() => navigate('home')}>
        {NOTEBOOK_COPY.back}
      </button>
      <p className="laptop-hint" data-show={awake} role="status">
        {touch ? NOTEBOOK_COPY.hintTouch : NOTEBOOK_COPY.hint}
        <i aria-hidden>↓</i>
      </p>
    </div>
  )
}
