import { ASSETS, HOTSPOTS } from '../../config/scene'
import type { HotspotVisual } from '../../hooks/useHomeScene'
import { hotspotRect } from '../../lib/layout'

/** The phone. Hover and its screen lights up. */
export function PhoneObject({ visual }: { visual: HotspotVisual }) {
  const config = HOTSPOTS.phone
  const rect = hotspotRect(config)
  const [naturalWidth, naturalHeight] = config.natural
  return (
    <div
      className="scene-object phone-object"
      data-object="phone"
      data-visual={visual}
      style={{
        left: rect.x,
        top: rect.y,
        width: naturalWidth,
        height: naturalHeight,
        transform: `scale(${rect.w / naturalWidth})`,
      }}
    >
      <img className="phone-off" src={ASSETS.phoneOff} alt="" />
      <img className="phone-on" src={ASSETS.phoneOn} alt="" />
    </div>
  )
}
