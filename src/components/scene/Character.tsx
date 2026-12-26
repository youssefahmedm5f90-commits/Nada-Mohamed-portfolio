import { CHARACTER } from '../../config/scene'
import { toStage } from '../../lib/layout'

/** Her, leaning against the tree. */
export function Character() {
  const { frame, src, alt } = CHARACTER
  return (
    <img
      className="character"
      src={src}
      alt={alt}
      style={{ left: toStage(frame.x), top: toStage(frame.y), width: toStage(frame.w) }}
    />
  )
}
