import type { HotspotVisual } from '../../hooks/useHomeScene'
import type { SceneRefs } from '../../hooks/useSceneRefs'
import type { HotspotKey } from '../../types/scene'
import { BackgroundLayer } from './BackgroundLayer'
import { ForegroundLayer } from './ForegroundLayer'
import { SkyLayer } from './SkyLayer'

interface Props {
  refs: SceneRefs
  visualFor: (key: HotspotKey) => HotspotVisual
}

/** The 1920x1080 canvas of layers. The camera moves and scales this whole element. */
export function Stage({ refs, visualFor }: Props) {
  return (
    <div ref={refs.stage} className="stage">
      <div ref={refs.blur}>
        <SkyLayer layerRef={refs.sky} />
        <BackgroundLayer layerRef={refs.background} treeVisual={visualFor('tree')} />
      </div>
      <ForegroundLayer layerRef={refs.foreground} visualFor={visualFor} />
    </div>
  )
}
