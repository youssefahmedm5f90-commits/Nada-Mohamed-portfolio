import type { RefObject } from 'react'
import { ASSETS, EDGE_MIRRORS } from '../../config/scene'
import type { HotspotVisual } from '../../hooks/useHomeScene'

interface Props {
  layerRef: RefObject<HTMLDivElement | null>
  treeVisual: HotspotVisual
}

/** The hill with flowers, and the mango tree behind her (glows white on hover). */
export function BackgroundLayer({ layerRef, treeVisual }: Props) {
  return (
    <div ref={layerRef} className="layer">
      <img className="layer-image" src={ASSETS.earth} alt="" />
      <img className="layer-image tree" data-visual={treeVisual} src={ASSETS.tree} alt="" />
      {/* Mirrored copies at both sides so wide screens show more meadow. */}
      {EDGE_MIRRORS.map((left) => (
        <img
          key={`earth${left}`}
          className="layer-image mirrored"
          style={{ left }}
          src={ASSETS.earth}
          alt=""
        />
      ))}
      {EDGE_MIRRORS.map((left) => (
        <img
          key={`tree${left}`}
          className="layer-image mirrored tree"
          data-visual={treeVisual}
          style={{ left }}
          src={ASSETS.tree}
          alt=""
        />
      ))}
    </div>
  )
}
