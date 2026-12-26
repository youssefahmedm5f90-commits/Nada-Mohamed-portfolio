import { useRef } from 'react'
import type { CSSProperties } from 'react'
import { PROJECTS_COPY } from '../../config/laptopScene'
import { PROJECTS } from '../../config/projects'
import { useOpenSection } from '../../hooks/useOpenSection'
import { useProjectsStepper } from '../../hooks/useProjectsStepper'
import { useViewport } from '../../hooks/useViewport'
import { layerRef } from '../../lib/viewLayers'
import { useUiStore } from '../../store/useUiStore'
import { PaperGrain } from '../scene/Overlays'
import { PhoneFrame } from './PhoneFrame'
import { ProjectCopy } from './ProjectCopy'
import { ProjectRail } from './ProjectRail'

const pad = (n: number) => String(n + 1).padStart(2, '0')

/** Inside the laptop screen: one app at a time, in 3D phones. Scroll to meet the next one. */
export function ProjectsPage() {
  const root = useRef<HTMLElement | null>(null)
  const view = useUiStore((state) => state.view)
  const pending = useUiStore((state) => state.pending)
  const navigate = useUiStore((state) => state.navigate)
  const openSection = useOpenSection()
  const { width, height } = useViewport()
  const active = view === 'projects' && !pending
  const { index, goTo, next, last } = useProjectsStepper(view === 'projects', root, width / height < 0.95)
  const atEnd = index === last

  return (
    <section
      ref={(el) => {
        root.current = el
        layerRef('projects')(el)
      }}
      className="projects-layer"
      aria-label="My projects"
      aria-hidden={view !== 'projects'}
    >
      {PROJECTS.map((p) => (
        <div key={p.id} className="pj-bg" style={{ '--c': p.accent } as CSSProperties} />
      ))}
      <PaperGrain />

      <button type="button" className="view-back" data-show={active} onClick={() => navigate('laptop')}>
        {PROJECTS_COPY.back}
      </button>
      <div className="pj-counter" data-show={active}>
        <b>{pad(index)}</b> / {pad(last)}
      </div>

      <div className="pj-stage">
        <div className="pj-copy-col">
          {PROJECTS.map((p, i) => (
            <ProjectCopy key={p.id} project={p} position={i} />
          ))}
        </div>
        <div className="pj-phones">
          {PROJECTS.map((p, i) => (
            <div key={p.id} className="pj-slot" style={{ '--c': p.accent } as CSSProperties}>
              <span className="pj-glow" />
              <span className="pj-ghost" aria-hidden>
                {pad(i)}
              </span>
              <div className="pj-float">
                <div className="pj-tilt">
                  <PhoneFrame src={p.image} alt={`${p.name} app screenshot`} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <ProjectRail index={index} onPick={goTo} />
      <div className="pj-scroll" data-show={active}>
        {atEnd ? (
          <button type="button" onClick={() => openSection('contact')}>
            {PROJECTS_COPY.last} · let's talk →
          </button>
        ) : (
          <button type="button" onClick={next}>
            {PROJECTS_COPY.next} <i aria-hidden>↓</i>
          </button>
        )}
      </div>
    </section>
  )
}
