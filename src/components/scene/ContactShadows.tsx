import { SHADOWS } from '../../config/scene'
import { toStage } from '../../lib/layout'

/** Soft dark ovals under her and the objects, so they sit on the grass. */
export function ContactShadows() {
  return (
    <>
      {SHADOWS.map(({ id, frame: [x, y, w, h] }) => (
        <div
          key={id}
          className="contact-shadow"
          style={{ left: toStage(x), top: toStage(y), width: toStage(w), height: toStage(h) }}
        />
      ))}
    </>
  )
}
