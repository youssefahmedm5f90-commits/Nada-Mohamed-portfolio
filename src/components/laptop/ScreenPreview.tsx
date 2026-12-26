import { LAPTOP_SCENE } from '../../config/laptopScene'
import { PROJECTS } from '../../config/projects'
import { PROJECTS_COPY } from '../../config/laptopScene'
import { layerRef } from '../../lib/viewLayers'
import { PhoneFrame } from '../projects/PhoneFrame'

const first = PROJECTS[0]

/**
 * The laptop's screen: black glass, with a small copy of the first project behind it.
 * The preview is invisible until the laptop is hovered, then shows softly blurred.
 */
export function ScreenPreview() {
  const { x, y, w, h } = LAPTOP_SCENE.screen
  return (
    <div className="laptop-screen" style={{ left: x, top: y, width: w, height: h }}>
      <div ref={layerRef('laptopPreview')} className="laptop-preview" style={{ opacity: 0 }}>
        <span className="lp-eyebrow">{PROJECTS_COPY.eyebrow}</span>
        <b className="lp-title">{first.name}</b>
        <span className="lp-note">{first.note}</span>
        <ul className="lp-chips">
          {first.stack.slice(0, 3).map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="lp-phone">
          <PhoneFrame src={first.image} alt="" />
        </div>
      </div>
      <span className="laptop-glass" />
    </div>
  )
}
