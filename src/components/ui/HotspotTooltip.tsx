import { HOTSPOT_LABELS } from '../../config/site'
import { useTypewriter } from '../../hooks/useTypewriter'
import type { TooltipAnchor } from '../../hooks/useHotspots'
import { clamp } from '../../lib/math'

interface Props {
  anchor: TooltipAnchor | null
  screenWidth: number
}

/** Little pill above a hovered object. The label types itself out. */
export function HotspotTooltip({ anchor, screenWidth }: Props) {
  const label = anchor ? HOTSPOT_LABELS[anchor.key] : ''
  const typed = useTypewriter(label)
  if (!anchor) return null
  return (
    <div
      role="status"
      className="type-cursor pointer-events-none fixed z-20 -translate-x-1/2 -translate-y-full rounded-full border border-paper-line bg-pill px-3.5 py-2 font-hand text-[22px] whitespace-nowrap text-accent shadow-[0_6px_20px_rgba(40,20,20,0.18)] backdrop-blur-md"
      style={{ left: clamp(anchor.x, 70, screenWidth - 70), top: Math.max(40, anchor.y) }}
    >
      {typed}
    </div>
  )
}
