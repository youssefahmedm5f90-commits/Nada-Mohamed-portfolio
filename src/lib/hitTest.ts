import { CHARACTER, HOTSPOTS, HOTSPOT_ORDER } from '../config/scene'
import type { AlphaMask, HotspotKey, Point, Rect } from '../types/scene'
import { isSolidAt } from './alphaMask'
import { hotspotRect, stageRect } from './layout'

export type MaskMap = Partial<Record<HotspotKey | 'character', AlphaMask | null>>

const inside = (point: Point, rect: Rect) =>
  point.x >= rect.x && point.x <= rect.x + rect.w && point.y >= rect.y && point.y <= rect.y + rect.h

const solidAt = (mask: AlphaMask | null | undefined, point: Point, rect: Rect) =>
  !mask || isSolidAt(mask, (point.x - rect.x) / rect.w, (point.y - rect.y) / rect.h)

/** Which object (if any) is under this stage point? Transparent corners don't count. */
export function hitTestHotspots(point: Point, masks: MaskMap): HotspotKey | null {
  for (const key of HOTSPOT_ORDER) {
    const rect = hotspotRect(HOTSPOTS[key])
    if (!inside(point, rect) || !solidAt(masks[key], point, rect)) continue
    if (key === 'tree') {
      // She sits in front of the trunk: hovering her must not light up the tree.
      const her = stageRect(CHARACTER.frame, CHARACTER.natural)
      if (inside(point, her) && masks.character && solidAt(masks.character, point, her)) return null
    }
    return key
  }
  return null
}
