import { HOTSPOTS } from '../../config/scene'
import type { HotspotVisual } from '../../hooks/useHomeScene'
import { hotspotRect } from '../../lib/layout'
import type { HotspotKey } from '../../types/scene'

interface Props {
  objectKey: Exclude<HotspotKey, 'phone' | 'tree'>
  visual: HotspotVisual
}

/** A plain clickable object in the grass (laptop or notebook). It glows when hot. */
export function SceneObject({ objectKey, visual }: Props) {
  const config = HOTSPOTS[objectKey]
  const rect = hotspotRect(config)
  return (
    <div
      className="scene-object"
      data-object={objectKey}
      data-visual={visual}
      style={{ left: rect.x, top: rect.y, width: rect.w }}
    >
      <img src={config.src} alt="" />
    </div>
  )
}
