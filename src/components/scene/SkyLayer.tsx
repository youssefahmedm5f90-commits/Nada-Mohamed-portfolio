import type { RefObject } from 'react'
import { Clouds } from './Clouds'

/** Blue sky gradient with clouds. Moves a little with the mouse (parallax). */
export function SkyLayer({ layerRef }: { layerRef: RefObject<HTMLDivElement | null> }) {
  return (
    <div ref={layerRef} className="layer">
      <div className="sky-gradient" />
      <Clouds />
    </div>
  )
}
