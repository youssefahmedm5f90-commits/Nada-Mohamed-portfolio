import type { CSSProperties } from 'react'
import type { Project } from '../../types/projects'

interface Props {
  project: Project
  position: number
}

const pad = (n: number) => String(n + 1).padStart(2, '0')

/** The words for one app. Title letters, lines and chips are animated separately by the stepper. */
export function ProjectCopy({ project, position }: Props) {
  return (
    <article className="pj-copy" style={{ '--c': project.accent } as CSSProperties}>
      <div className="pj-row pj-line">
        <span className="pj-index">{pad(position)}</span>
        <span className="pj-kind">{project.kind}</span>
      </div>
      <h2 className="pj-title" aria-label={project.name}>
        {project.name.split(' ').map((word, w) => (
          <span className="pj-word" key={w} aria-hidden>
            {word.split('').map((char, c) => (
              <span className="pj-char" key={c}>
                {char}
              </span>
            ))}
          </span>
        ))}
      </h2>
      <p className="pj-note pj-line">{project.note}</p>
      <p className="pj-desc pj-line">{project.description}</p>
      <ul className="pj-chips">
        {project.stack.map((item) => (
          <li className="pj-chip" key={item}>
            {item}
          </li>
        ))}
      </ul>
      {project.context && <p className="pj-context pj-line">{project.context}</p>}
    </article>
  )
}
