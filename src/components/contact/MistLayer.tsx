import { layerRef } from '../../lib/viewLayers'

const BLOBS = [
  { left: '-20%', top: '-25%' },
  { left: '45%', top: '-30%' },
  { left: '-30%', top: '35%' },
  { left: '50%', top: '30%' },
  { left: '12%', top: '10%' },
]

/** A few soft clouds. The camera passes through them between the meadow and the Contact page. */
export function MistLayer() {
  return (
    <div ref={layerRef('mist')} className="mist-layer" aria-hidden>
      {BLOBS.map((b, i) => (
        <i key={i} className="mist-blob" style={b} />
      ))}
    </div>
  )
}
